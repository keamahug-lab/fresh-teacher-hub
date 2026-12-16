import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { isAllowedDocumentSource } from "@/lib/document-link";
import { resolveDocumentLocation } from "@/lib/document-redirect";

const querySchema = z.object({ source: z.string().min(1).max(2_048).url() });

export const Route = createFileRoute("/api/public/document")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const parsed = querySchema.safeParse({
          source: new URL(request.url).searchParams.get("source"),
        });
        if (!parsed.success || !isAllowedDocumentSource(parsed.data.source)) {
          return new Response("Unknown document source", { status: 400 });
        }

        const location = await resolveDocumentLocation(parsed.data.source);
        return new Response(null, {
          status: 307,
          headers: {
            Location: location,
            // A later migration run can add a missing object without changing this app link.
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
