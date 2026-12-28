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

export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export type DonationRequest = {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string; // YYYY-MM-DD
  donationTime: string; // HH:mm
  requestMessage: string;
  status: DonationStatus;
  donor?: { id: string; name: string; email: string };
  createdAt: string;
  updatedAt: string;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiResponse<T, M = Record<string, unknown>> = {
  success: boolean;
  message: string;
  data: T;
  meta?: M;
};

export type Overview = {
  totalUsers: number;
  totalDonors: number;
  totalRequests: number;
  totalFunding: number;
};

export type ChartRange = "daily" | "weekly" | "monthly";

export type RequestsChartPoint = {
  key: string;
  label: string;
  tooltip: string;
  count: number;
};

export type RequestsChartData = {
  range: ChartRange;
  total: number;
  points: RequestsChartPoint[];
};

export type StatusCount = {
  status: DonationStatus;
  count: number;
};

export type PublicRequest = Pick<
  DonationRequest,
  | "id"
  | "recipientName"
  | "recipientDistrict"
  | "recipientUpazila"
  | "bloodGroup"
  | "donationDate"
  | "donationTime"
>;

export type DonorResult = {
  id: string;
  name: string;
  image?: string | null;
  bloodGroup: string;
  district: string;
  upazila: string;
  email?: string;
};

export type FundingItem = {
  id: string;
  donorName: string;
  amount: number;
  currency: string;
  paidAt: string;
};

export type FundingMeta = PaginationMeta & { totalAmount: number };

export type ConfirmResult = {
  status: "paid" | "unpaid" | "expired";
  funding: FundingItem | null;
};
