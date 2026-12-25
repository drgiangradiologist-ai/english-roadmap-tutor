import type { PronStatus } from "@/lib/pronunciation/storage";
import { StatusBadge } from "../grammar/badges";

/** Same three states and look as the grammar module. */
export function PronStatusBadge({ status }: { status: PronStatus }) {
  return <StatusBadge status={status === "learning" ? "reviewing" : status} />;
}

export function SaveWarning({ show }: { show: boolean }) {
  return show ? <p role="alert" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">Trình duyệt không cho lưu dữ liệu, nên tiến độ sẽ mất khi bạn đóng trang này.</p> : null;
}
