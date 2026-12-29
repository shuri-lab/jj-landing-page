import { formatUsd } from "./plans";
import type { SignupBillingInterval } from "./types";

const money = (amount: number) => (Number.isInteger(amount) ? `$${amount}` : formatUsd(amount));

/**
 * The billing line under the pay button.
 *
 * A discount code applies to the first payment only, so with a code the line
 * says what she pays today and what the plan costs after that. Both amounts
 * come from the plan (`planAmount` is the plan's own price, `totalAmount` is
 * what today's payment is after the code); nothing here knows a price.
 */
export function checkoutTermsCadence(args: {
  billingInterval: SignupBillingInterval;
  planAmount: number;
  totalAmount: number;
  monthlyRenewal?: number | null;
}): string {
  const { billingInterval, planAmount, totalAmount } = args;
  if (billingInterval === "FULL_PROGRAM") {
    return `One payment of ${money(totalAmount)} for the full program — no renewal.`;
  }
  const renewal = args.monthlyRenewal;
  if (billingInterval === "MULTI_MONTH" && typeof renewal === "number" && Number.isFinite(renewal) && renewal > 0) {
    return `${money(totalAmount)} today covers the first 3 months. Then your membership renews automatically at ${money(renewal)}/month until you cancel.`;
  }
  const renews = (amount: number) =>
    billingInterval === "MULTI_MONTH"
      ? `${money(amount)} every 3 months`
      : `${money(amount)}/month`;
  if (totalAmount < planAmount) {
    return `${money(totalAmount)} today, then ${renews(planAmount)}, cancel anytime.`;
  }
  return `${renews(totalAmount)}, cancel anytime.`;
}
