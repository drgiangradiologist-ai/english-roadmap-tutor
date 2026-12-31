import Link from "next/link";
import { EmptyState } from "./ui";

export function NotFoundScreen() {
  return (
    <EmptyState icon="🧭" title="Không tìm thấy trang này.">
      <p className="text-sm text-slate-600">Địa chỉ có thể đã đổi hoặc gõ nhầm.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/today" className="btn-primary">Về Hôm nay</Link>
        <Link href="/search" className="btn-ghost">Tìm kiếm</Link>
      </div>
    </EmptyState>
  );
}
