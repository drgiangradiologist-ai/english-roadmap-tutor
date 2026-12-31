import { EmptyState } from "./ui";

/** Shown instead of a page that failed to draw. */
export function ErrorScreen({ onRetry, children }: { onRetry: () => void; children?: React.ReactNode }) {
  return (
    <div role="alert">
      <EmptyState icon="🛠️" title="Trang này gặp lỗi khi hiển thị.">
        <p className="text-sm text-slate-600">Tiến độ đã lưu của bạn không bị ảnh hưởng.</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary" onClick={onRetry}>Thử lại</button>
          {children}
        </div>
      </EmptyState>
    </div>
  );
}
