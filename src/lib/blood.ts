import { BLOOD_GROUPS } from "./constants";

export type BloodGroupValue = (typeof BLOOD_GROUPS)[number];

export const CAN_DONATE_TO: Record<BloodGroupValue, BloodGroupValue[]> = {
  "O-": [...BLOOD_GROUPS],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

export const getCanReceiveFrom = (group: BloodGroupValue): BloodGroupValue[] =>
  BLOOD_GROUPS.filter((donor) => CAN_DONATE_TO[donor].includes(group));

// ডোনারের গ্রুপ থেকে রিকোয়েস্টের গ্রুপে লাল রক্তকণিকা সামঞ্জস্য আছে কিনা
export const isCompatible = (donor: string, recipient: string) =>
  (CAN_DONATE_TO[donor as BloodGroupValue] ?? []).includes(
    recipient as BloodGroupValue,
  );
