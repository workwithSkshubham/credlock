import {
  Ban,
  CheckCheck,
  CircleCheck,
  CircleDashed,
  Eye,
  Hammer,
  Loader,
  Lock,
  type LucideIcon,
  PencilLine,
  Scale,
  Send,
  Undo2,
} from "lucide-react";
import { statusInfo } from "@/lib/status";
import type { MilestoneStatus } from "@/types";

const icons: Record<MilestoneStatus, LucideIcon> = {
  awaiting_funding: CircleDashed,
  funding_processing: Loader,
  funded: Lock,
  in_progress: Hammer,
  submitted: Send,
  under_review: Eye,
  revision_requested: PencilLine,
  approved: CircleCheck,
  payment_processing: Loader,
  settled: CheckCheck,
  disputed: Scale,
  refunded: Undo2,
  cancelled: Ban,
};

export function StatusBadge({ status }: { status: MilestoneStatus }) {
  const Icon = icons[status];
  return (
    <span className="type-small inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 font-semibold whitespace-nowrap">
      <Icon aria-hidden="true" className="size-4 text-blue" />
      {statusInfo[status].label}
    </span>
  );
}
