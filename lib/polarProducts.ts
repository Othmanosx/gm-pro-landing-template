export type Plan = "monthly" | "yearly" | "lifetime";

export const PRODUCT_IDS: Record<Plan, string> = {
  monthly: process.env.POLAR_MONTHLY_PRODUCT_ID!,
  yearly: process.env.POLAR_YEARLY_PRODUCT_ID!,
  lifetime: process.env.POLAR_LIFETIME_PRODUCT_ID!,
};
