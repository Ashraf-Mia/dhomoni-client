export const getInitials = (name?: string) =>
  name
    ?.split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "U";

// "আজ" ঢাকার সময় অনুযায়ী, YYYY-MM-DD ফরম্যাটে (সার্ভারের নিয়মের সাথে মিলিয়ে)
export const getTodayInDhaka = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

// "2027-01-05" → "5 Jan 2027" (টাইমজোনে তারিখ যেন না সরে)
export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// "14:30" → "2:30 PM"
export const formatTime = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${suffix}`;
};

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

// Stripe-এ ডলারে পেমেন্ট ধরা হয়েছে
export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);

// "2026-12-28T10:00:00.000Z" → "28 Dec 2026" (ঢাকার সময়ে)
export const formatTimestamp = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
