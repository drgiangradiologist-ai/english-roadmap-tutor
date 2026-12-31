import type { PronStatus } from "@/lib/pronunciation/storage";
import { StatusBadge } from "../grammar/badges";

/** Same three states and look as the grammar module. */
export function PronStatusBadge({ status }: { status: PronStatus }) {
  return <StatusBadge status={status === "learning" ? "reviewing" : status} />;
}
