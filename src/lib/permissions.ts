import type { Role } from "./constants";
import type { DonationRequest } from "./types";

export type Actor = { id: string; role: Role };

export const toActor = (user: { id: string; role?: string | null }): Actor => ({
  id: user.id,
  role: (user.role ?? "donor") as Role,
});

// edit/delete: admin সব , donor শুধু নিজেরটা, volunteer পারবে না
export const canManageRequest = (actor: Actor, request: DonationRequest) =>
  actor.role === "admin" ||
  (actor.role === "donor" && request.requesterId === actor.id);

// done/canceled: শুধু inprogress অবস্থায়
export const canChangeRequestStatus = (
  actor: Actor,
  request: DonationRequest,
) =>
  request.status === "inprogress" &&
  (actor.role === "admin" ||
    actor.role === "volunteer" ||
    request.requesterId === actor.id);
