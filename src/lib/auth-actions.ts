import { authClient } from "./auth-client";
import { clearToken } from "./api";

export async function signOutUser() {
  await authClient.signOut();
  clearToken();
}
