import type { Accent } from "@/lib/curriculum/types";

export const ACCENT_LABEL: Record<Accent, "US" | "UK"> = { AmE: "US", BrE: "UK" };

export function AccentToggle({ accent, onChange }: { accent: Accent; onChange: (a: Accent) => void }) {
  return (
    <span role="group" aria-label="Giọng đọc" className="tone-panel inline-flex rounded-full p-1">
      {(["AmE", "BrE"] as const).map((a) => (
        <button
          key={a}
          type="button"
          aria-pressed={accent === a}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation();
            onChange(a);
          }}
          className={`min-h-9 min-w-11 rounded-full px-3 text-sm font-extrabold transition ${accent === a ? "tone-fill" : "text-slate-800"}`}
        >
          {ACCENT_LABEL[a]}
        </button>
      ))}
    </span>
  );
}
