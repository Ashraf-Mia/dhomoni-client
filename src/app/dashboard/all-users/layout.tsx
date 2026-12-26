import AuthGuard from "@/components/auth/auth-guard";

export default function AllUsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard roles={["admin"]}>{children}</AuthGuard>;
}
