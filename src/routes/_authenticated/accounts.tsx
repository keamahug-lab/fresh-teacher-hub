import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { listAccounts, setUploader } from "@/lib/uploads.functions";

export const Route = createFileRoute("/_authenticated/accounts")({
  head: () => ({
    meta: [
      { title: "Accounts – Fresh Teacher's Library" },
      { name: "description", content: "Approve who may upload documents." },
      { property: "og:title", content: "Accounts – Fresh Teacher's Library" },
      { property: "og:description", content: "Approve who may upload documents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Accounts,
});

function Accounts() {
  const queryClient = useQueryClient();
  const loadAccounts = useServerFn(listAccounts);
  const changeUploader = useServerFn(setUploader);
  const accounts = useQuery({ queryKey: ["accounts"], queryFn: () => loadAccounts() });

  const approval = useMutation({
    mutationFn: async (input: { userId: string; approved: boolean }) => {
      const result = await changeUploader({ data: input });
      if (!result.ok) throw new Error();
    },
    onSuccess: async (_result, input) => {
      toast.success(input.approved ? "Approved to upload" : "Approval removed");
      await queryClient.invalidateQueries({ queryKey: ["accounts"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
    onError: () => toast.error("That change could not be saved."),
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <h1 className="truncate text-xl font-semibold tracking-tight">Accounts</h1>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link to="/dashboard">Back to dashboard</Link>
          </Button>
        </div>

        {accounts.isPending ? (
          <p className="mt-6 text-sm text-muted-foreground">Loading accounts…</p>
        ) : accounts.isError ? (
          <p className="mt-6 text-sm text-foreground">The accounts could not be loaded.</p>
        ) : !accounts.data.allowed ? (
          <p className="mt-6 text-sm text-muted-foreground">
            Only the library owner can manage accounts.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
            {accounts.data.accounts.map((account) => (
              <li
                key={account.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {account.fullName || "No name yet"}
                    {account.isAdmin ? " · Owner" : ""}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {account.email} · {account.canUpload ? "Can upload" : "Waiting for approval"}
                  </p>
                </div>
                {account.isAdmin ? null : (
                  <Button
                    size="sm"
                    variant={account.canUpload ? "outline" : "default"}
                    className="shrink-0"
                    disabled={approval.isPending}
                    onClick={() =>
                      approval.mutate({ userId: account.id, approved: !account.canUpload })
                    }
                  >
                    {account.canUpload ? "Remove approval" : "Approve"}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
