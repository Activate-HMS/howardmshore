import type { Metadata } from "next";
import { RequestRow } from "@/components/admin/request-row";
import { PageHeading, Panel } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { listBookingRequests } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Requests" };

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });

export default async function RequestsPage() {
  await requireUser();
  const requests = await listBookingRequests();
  return (
    <>
      <PageHeading title="Requests" />
      <p className="-mt-3 mb-5 text-sm text-muted-foreground">
        Everything sent through the Book Howard form, newest first. Times are Eastern.
      </p>
      {requests.length === 0 ? (
        <Panel>
          <p className="text-sm text-muted-foreground">No requests yet.</p>
        </Panel>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-white">
          {requests.map(({ createdAt, handledAt, firstName, lastName, ...r }) => (
            <RequestRow
              key={r.id}
              request={{ ...r, name: `${firstName} ${lastName}`, received: when(createdAt), handled: Boolean(handledAt) }}
            />
          ))}
        </ul>
      )}
    </>
  );
}
