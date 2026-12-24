import type { Metadata } from "next";
import ProfileForm from "@/components/dashboard/profile-form";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">My Profile</h1>
        <p className="text-muted-foreground">
          View and update your personal information.
        </p>
      </div>
      <ProfileForm />
    </div>
  );
}
