import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { UPLOAD_CONTENT_TYPES, uploadExtension, uploadRequestSchema } from "./upload-rules";
import { presignUpload, storedSize, uploadPublicUrl, uploadStorageKey } from "./uploads.server";

export const getDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const [profile, roles, uploads] = await Promise.all([
      supabase.from("profiles").select("email, full_name").eq("id", userId).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase
        .from("uploaded_documents")
        .select("id, title, class_level, subject, file_name, size_bytes, storage_key, created_at")
        .eq("uploader_id", userId)
        .eq("status", "uploaded")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(100),
    ]);
    if (profile.error || roles.error || uploads.error) {
      throw new Error("The dashboard could not be loaded.");
    }
    const roleNames = roles.data.map((row) => row.role);
    return {
      email: profile.data?.email ?? "",
      fullName: profile.data?.full_name ?? "",
      isAdmin: roleNames.includes("admin"),
      canUpload: roleNames.includes("uploader"),
      uploads: uploads.data.map((row) => ({
        id: row.id,
        title: row.title,
        classLevel: row.class_level,
        subject: row.subject,
        fileName: row.file_name,
        sizeBytes: row.size_bytes,
        url: uploadPublicUrl(row.storage_key),
        createdAt: row.created_at,
      })),
    };
  });

export const updateName = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ fullName: z.string().trim().min(2).max(100) }).parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("profiles")
      .update({ full_name: data.fullName })
      .eq("id", context.userId);
    if (error) throw new Error("Your name could not be saved.");
    return { ok: true };
  });

type UploadTicket =
  | { ok: true; id: string; uploadUrl: string; contentType: string }
  | { ok: false; error: string };

export const requestUpload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => uploadRequestSchema.parse(d))
  .handler(async ({ data, context }): Promise<UploadTicket> => {
    const { supabase, userId } = context;
    const approved = await supabase.rpc("has_role", { _user_id: userId, _role: "uploader" });
    if (approved.error || approved.data !== true) {
      return { ok: false, error: "Your account has not been approved to upload yet." };
    }

    const extension = uploadExtension(data.fileName);
    const contentType = extension ? UPLOAD_CONTENT_TYPES[extension] : undefined;
    if (!extension || !contentType) return { ok: false, error: "This file type is not accepted." };

    const id = crypto.randomUUID();
    const storageKey = uploadStorageKey(id, extension);
    const uploadUrl = await presignUpload(storageKey);
    if (!uploadUrl) return { ok: false, error: "Document storage is not connected yet." };

    // Rows are written only here, after the approval check, so nobody can claim a file they did not send.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("uploaded_documents").insert({
      id,
      uploader_id: userId,
      title: data.title,
      class_level: data.classLevel,
      subject: data.subject,
      description: data.description,
      file_name: data.fileName,
      storage_key: storageKey,
      content_type: contentType,
      size_bytes: data.sizeBytes,
    });
    if (error) {
      console.error(error);
      return { ok: false, error: "The upload could not be started. Please try again." };
    }
    return { ok: true, id, uploadUrl, contentType };
  });

export const confirmUpload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }): Promise<{ ok: boolean; error?: string }> => {
    const row = await context.supabase
      .from("uploaded_documents")
      .select("id, storage_key, size_bytes")
      .eq("id", data.id)
      .eq("uploader_id", context.userId)
      .maybeSingle();
    if (row.error || !row.data) return { ok: false, error: "That upload was not found." };

    const size = await storedSize(row.data.storage_key);
    if (size === null || size !== row.data.size_bytes) {
      return { ok: false, error: "The file did not arrive completely. Please upload it again." };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("uploaded_documents")
      .update({ status: "uploaded" })
      .eq("id", row.data.id);
    if (error) return { ok: false, error: "The document could not be saved. Please try again." };
    return { ok: true };
  });

export const listAccounts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const admin = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (admin.error || admin.data !== true) return { allowed: false as const, accounts: [] };

    // Row-level rules let only an owner read other people's profiles and roles.
    const [profiles, roles] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, email, full_name, created_at")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(500),
      supabase.from("user_roles").select("user_id, role").limit(2000),
    ]);
    if (profiles.error || roles.error) throw new Error("The accounts could not be loaded.");
    return {
      allowed: true as const,
      accounts: profiles.data.map((profile) => {
        const own = roles.data.filter((r) => r.user_id === profile.id).map((r) => r.role);
        return {
          id: profile.id,
          email: profile.email,
          fullName: profile.full_name,
          isAdmin: own.includes("admin"),
          canUpload: own.includes("uploader"),
        };
      }),
    };
  });

export const setUploader = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ userId: z.string().uuid(), approved: z.boolean() }).parse(d))
  .handler(async ({ data, context }): Promise<{ ok: boolean }> => {
    const { supabase, userId } = context;
    const admin = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (admin.error || admin.data !== true) return { ok: false };

    const result = data.approved
      ? await supabase
          .from("user_roles")
          .upsert(
            { user_id: data.userId, role: "uploader" },
            { onConflict: "user_id,role", ignoreDuplicates: true },
          )
      : await supabase
          .from("user_roles")
          .delete()
          .eq("user_id", data.userId)
          .eq("role", "uploader");
    return { ok: !result.error };
  });
