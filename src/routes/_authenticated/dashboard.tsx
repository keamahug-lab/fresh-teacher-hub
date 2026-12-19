import { useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import {
  CLASS_LEVELS,
  MAX_UPLOAD_BYTES,
  UPLOAD_EXTENSIONS,
  formatBytes,
  uploadExtension,
} from "@/lib/upload-rules";
import { confirmUpload, getDashboard, requestUpload, updateName } from "@/lib/uploads.functions";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Upload dashboard – Fresh Teacher's Library" },
      { name: "description", content: "Upload documents to Fresh Teacher's Library." },
      { property: "og:title", content: "Upload dashboard – Fresh Teacher's Library" },
      { property: "og:description", content: "Upload documents to Fresh Teacher's Library." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

/** Sends the file straight to storage, reporting progress as a whole percentage. */
function sendFile(url: string, file: File, contentType: string, onProgress: (p: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error()));
    xhr.onerror = () => reject(new Error());
    xhr.send(file);
  });
}

function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const loadDashboard = useServerFn(getDashboard);
  const saveName = useServerFn(updateName);
  const startUpload = useServerFn(requestUpload);
  const finishUpload = useServerFn(confirmUpload);

  const dashboard = useQuery({ queryKey: ["dashboard"], queryFn: () => loadDashboard() });

  const [name, setName] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [classLevel, setClassLevel] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const fileInput = useRef<HTMLInputElement | null>(null);

  const nameMutation = useMutation({
    mutationFn: (fullName: string) => saveName({ data: { fullName } }),
    onSuccess: async () => {
      toast.success("Name saved");
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      await queryClient.invalidateQueries({ queryKey: ["accounts"] });
    },
    onError: () => toast.error("Your name could not be saved."),
  });

  const uploadMutation = useMutation({
    mutationFn: async (chosen: File) => {
      const ticket = await startUpload({
        data: {
          title,
          classLevel: classLevel as (typeof CLASS_LEVELS)[number],
          subject,
          description,
          fileName: chosen.name,
          sizeBytes: chosen.size,
        },
      });
      if (!ticket.ok) throw new Error(ticket.error);
      setProgress(0);
      try {
        await sendFile(ticket.uploadUrl, chosen, ticket.contentType, setProgress);
      } catch {
        throw new Error("The file could not be sent. Check your connection and try again.");
      }
      const done = await finishUpload({ data: { id: ticket.id } });
      if (!done.ok) throw new Error(done.error ?? "The upload could not be finished.");
    },
    onSuccess: async () => {
      toast.success("Document uploaded");
      setTitle("");
      setSubject("");
      setDescription("");
      setFile(null);
      if (fileInput.current) fileInput.current.value = "";
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Upload failed."),
    onSettled: () => setProgress(null),
  });

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  };

  const fileProblem = !file
    ? null
    : uploadExtension(file.name) === null
      ? `Choose one of: ${UPLOAD_EXTENSIONS.join(", ")}`
      : file.size > MAX_UPLOAD_BYTES
        ? `This file is larger than ${formatBytes(MAX_UPLOAD_BYTES)}.`
        : file.size === 0
          ? "This file is empty."
          : null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!file || fileProblem || !classLevel) return;
    uploadMutation.mutate(file);
  };

  if (dashboard.isPending) {
    return <main className="p-8 text-sm text-muted-foreground">Loading your dashboard…</main>;
  }
  if (dashboard.isError) {
    return (
      <main className="p-8">
        <p className="text-sm text-foreground">Your dashboard could not be loaded.</p>
        <Button className="mt-4" onClick={() => void dashboard.refetch()}>
          Try again
        </Button>
      </main>
    );
  }

  const data = dashboard.data;
  const shownName = name ?? data.fullName;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold tracking-tight">Upload dashboard</h1>
            <p className="truncate text-sm text-muted-foreground">{data.email}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {data.isAdmin ? (
              <Button asChild variant="outline" size="sm">
                <Link to="/accounts">Accounts</Link>
              </Button>
            ) : null}
            <Button variant="outline" size="sm" onClick={() => void signOut()}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl gap-8 px-4 py-8">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Your name</h2>
          <p className="mt-1 text-sm text-muted-foreground">Shown beside the documents you upload.</p>
          <form
            className="mt-4 flex flex-wrap items-end gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              nameMutation.mutate(shownName);
            }}
          >
            <div className="min-w-0 flex-1">
              <Label htmlFor="full-name">Full name</Label>
              <Input
                id="full-name"
                className="mt-1"
                value={shownName}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                maxLength={100}
                required
              />
            </div>
            <Button type="submit" variant="outline" disabled={nameMutation.isPending}>
              Save name
            </Button>
          </form>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Upload a document</h2>
          {data.canUpload ? (
            <form className="mt-4 grid gap-4" onSubmit={submit}>
              <div>
                <Label htmlFor="doc-title">Title</Label>
                <Input
                  id="doc-title"
                  className="mt-1"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  minLength={3}
                  maxLength={200}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="doc-class">Class</Label>
                  <Select value={classLevel} onValueChange={setClassLevel}>
                    <SelectTrigger id="doc-class" className="mt-1">
                      <SelectValue placeholder="Choose a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {CLASS_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="doc-subject">Subject</Label>
                  <Input
                    id="doc-subject"
                    className="mt-1"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="doc-description">Description (optional)</Label>
                <Textarea
                  id="doc-description"
                  className="mt-1"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={1000}
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="doc-file">File</Label>
                <Input
                  id="doc-file"
                  ref={fileInput}
                  className="mt-1"
                  type="file"
                  accept={UPLOAD_EXTENSIONS.join(",")}
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                  required
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  PDF, Word, PowerPoint or Excel, up to {formatBytes(MAX_UPLOAD_BYTES)}.
                  {file && !fileProblem ? ` Selected: ${formatBytes(file.size)}.` : ""}
                </p>
                {fileProblem ? (
                  <p role="alert" className="mt-1 text-sm text-destructive">
                    {fileProblem}
                  </p>
                ) : null}
              </div>
              {progress !== null ? (
                <div>
                  <Progress value={progress} aria-label="Upload progress" />
                  <p className="mt-1 text-xs text-muted-foreground">{progress}% sent</p>
                </div>
              ) : null}
              <div>
                <Button
                  type="submit"
                  disabled={uploadMutation.isPending || !file || !!fileProblem || !classLevel}
                >
                  {uploadMutation.isPending ? "Uploading…" : "Upload document"}
                </Button>
              </div>
            </form>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Your account is waiting for approval. You will be able to upload here as soon as it
              has been approved.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Your documents</h2>
          {data.uploads.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">You have not uploaded any documents yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {data.uploads.map((upload) => (
                <li
                  key={upload.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{upload.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {upload.classLevel} · {upload.subject} · {formatBytes(upload.sizeBytes)}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="shrink-0">
                    <a href={upload.url} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
