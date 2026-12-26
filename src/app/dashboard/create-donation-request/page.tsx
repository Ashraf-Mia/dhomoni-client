import type { Metadata } from "next";
// import CreateRequestForm from "@/components/dashboard/create-request-form";
import RequestForm from "@/components/dashboard/request-form";

export const metadata: Metadata = { title: "Create Donation Request" };

export default function CreateDonationRequestPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Create Donation Request</h1>
        <p className="text-muted-foreground">
          Tell donors where and when blood is needed.
        </p>
      </div>
      <RequestForm />
    </div>
  );
}
