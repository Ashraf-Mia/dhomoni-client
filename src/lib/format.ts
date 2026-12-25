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
