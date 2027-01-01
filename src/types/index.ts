export type MilestoneStatus =
  | "awaiting_funding"
  | "funding_processing"
  | "funded"
  | "in_progress"
  | "submitted"
  | "under_review"
  | "revision_requested"
  | "approved"
  | "payment_processing"
  | "settled"
  | "disputed"
  | "refunded"
  | "cancelled";

/** Amounts are whole rupees. */
export interface Milestone {
  id: string;
  title: string;
  amount: number;
  status: MilestoneStatus;
}

export interface Project {
  id: string;
  title: string;
  milestones: Milestone[];
}

export interface FreelancerProfile {
  id: string;
  name: string;
  role: string;
  matchReasons: string[];
}
