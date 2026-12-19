import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in – Fresh Teacher's Library" },
      { name: "description", content: "Sign in to upload documents to Fresh Teacher's Library." },
      { property: "og:title", content: "Sign in – Fresh Teacher's Library" },
      { property: "og:description", content: "Sign in to upload documents to Fresh Teacher's Library." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  const signIn = async (provider: "google" | "lovable") => {
    setBusy(true);
    setError(null);
    // Returns to this public page; the signed-in check above then opens the dashboard.
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.redirected) return;
    if (result.error) {
      setError("Sign-in did not complete. Please try again.");
      setBusy(false);
      return;
    }
    void navigate({ to: "/dashboard", replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to add documents to Fresh Teacher's Library. New accounts can upload once they
          have been approved.
        </p>
        <div className="mt-6 grid gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => void signIn("google")}
            className="h-10 w-full justify-center gap-[10px] border-[#747775] bg-white px-3 text-sm font-medium text-[#1F1F1F] hover:bg-white hover:text-[#1F1F1F]"
          >
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            Continue with Google
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => void signIn("lovable")}
            className="h-10 w-full justify-center gap-[10px] px-3 text-sm font-medium"
          >
            <LovableMark className="size-[18px]" />
            Continue with Lovable
          </Button>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <p className="mt-6 text-sm text-muted-foreground">
          <Link to="/" className="underline underline-offset-4 hover:text-foreground">
            Back to the library
          </Link>
        </p>
      </div>
    </main>
  );
}
