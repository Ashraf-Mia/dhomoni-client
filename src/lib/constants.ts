export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export type Role = "admin" | "volunteer" | "donor";

export const DONATION_STATUSES = [
  "pending",
  "inprogress",
  "done",
  "canceled",
] as const;

export const DONATION_STATUS_LABELS: Record<
  (typeof DONATION_STATUSES)[number],
  string
> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};
