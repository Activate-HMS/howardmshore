import type { Metadata } from "next";
import { RequestInbox } from "@/components/admin/request-inbox";
import { PageHeading } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { listBookingRequests } from "@/lib/admin/store";
import { fullDate, howLongAgo } from "@/lib/admin/when";

export const metadata: Metadata = { title: "Requests" };

export default async function RequestsPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser();
  const { id } = await searchParams;
  const requests = (await listBookingRequests()).map(({ createdAt, handledAt, ...r }) => ({
    ...r,
    received: `${fullDate(createdAt)} Eastern`,
    ago: howLongAgo(createdAt),
    handled: Boolean(handledAt),
  }));
  return (
    <>
      <PageHeading title="Requests" />
      <RequestInbox key={id} requests={requests} initialId={id} />
    </>
  );
}
