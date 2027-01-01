import type { Milestone, MilestoneStatus } from "@/types";

/** Which total a milestone's money counts towards. */
type MoneyState = "unfunded" | "locked" | "released" | "returned";

export const statusInfo: Record<MilestoneStatus, { label: string; money: MoneyState }> = {
  awaiting_funding: { label: "Awaiting funding", money: "unfunded" },
  funding_processing: { label: "Funding processing", money: "unfunded" },
  funded: { label: "Funded", money: "locked" },
  in_progress: { label: "In progress", money: "locked" },
  submitted: { label: "Submitted", money: "locked" },
  under_review: { label: "Under review", money: "locked" },
  revision_requested: { label: "Changes requested", money: "locked" },
  approved: { label: "Approved", money: "locked" },
  payment_processing: { label: "Payment processing", money: "locked" },
  settled: { label: "Paid", money: "released" },
  disputed: { label: "Disputed", money: "locked" },
  refunded: { label: "Refunded", money: "returned" },
  cancelled: { label: "Cancelled", money: "returned" },
};

export function milestoneTotals(milestones: Milestone[]) {
  const sum = (money: MoneyState) =>
    milestones
      .filter((m) => statusInfo[m.status].money === money)
      .reduce((total, m) => total + m.amount, 0);

  return { locked: sum("locked"), released: sum("released"), toFund: sum("unfunded") };
}
