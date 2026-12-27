import AuthGuard from "@/components/auth/auth-guard";

export default function AllRequestsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard roles={["admin", "volunteer"]}>{children}</AuthGuard>;
}
