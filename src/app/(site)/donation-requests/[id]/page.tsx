import type { Metadata } from "next";
import AuthGuard from "@/components/auth/auth-guard";
import RequestDetails from "@/components/donation/request-details";

export const metadata: Metadata = { title: "Donation Request Details" };

export default async function DonationRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AuthGuard>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <RequestDetails id={id} />
      </main>
    </AuthGuard>
  );
}
