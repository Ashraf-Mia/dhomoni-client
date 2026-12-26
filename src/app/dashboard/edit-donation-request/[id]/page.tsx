import type { Metadata } from "next";
import EditRequestView from "@/components/dashboard/edit-request-view";

export const metadata: Metadata = { title: "Edit Donation Request" };

export default async function EditDonationRequestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditRequestView id={id} />;
}
