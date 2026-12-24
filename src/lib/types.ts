import type { Role } from "./constants";

export type UserStatus = "active" | "blocked";

export type Profile = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  status: UserStatus;
  bloodGroup: string;
  district: string;
  upazila: string;
  createdAt?: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
};
