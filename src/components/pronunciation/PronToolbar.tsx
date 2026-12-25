"use client";
import { ANNOTATED, CLEAN, LAYER_LABEL, LAYERS } from "@/lib/pronunciation/marks";
import { RATES, type PronunciationState } from "@/lib/pronunciation/storage";
import { Chip } from "../Chip";

type Settings = PronunciationState["settings"];

/** Clean / annotated switch, single layers, voice and speed. Settings are shared by all lessons. */
export function PronToolbar({ settings, onChange }: { settings: Settings; onChange: (patch: Partial<Settings>) => void }) {
  const on = LAYERS.filter((l) => settings.layers[l]).length;
  return (
    <section aria-label="Hiển thị và âm thanh" className="card grid gap-3 p-4 md:grid-cols-[1fr_auto]">
      <div className="space-y-2">
        <div role="group" aria-label="Chế độ xem" className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-semibold text-slate-600">Xem</span>
          <Chip on={on === 0} onClick={() => onChange({ layers: { ...CLEAN } })}>Chữ sạch</Chip>
          <Chip on={on === LAYERS.length} onClick={() => onChange({ layers: { ...ANNOTATED } })}>Đủ chú thích</Chip>
        </div>
        <div role="group" aria-label="Lớp chú thích" className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-semibold text-slate-600">Từng lớp</span>
          {LAYERS.map((l) => <Chip key={l} on={settings.layers[l]} onClick={() => onChange({ layers: { ...settings.layers, [l]: !settings.layers[l] } })}>{LAYER_LABEL[l]}</Chip>)}
        </div>
      </div>
      <div className="space-y-2">
        <div role="group" aria-label="Giọng đọc" className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-semibold text-slate-600">Giọng</span>
          <Chip on={settings.accent === "AmE"} onClick={() => onChange({ accent: "AmE" })}>Mỹ (GA)</Chip>
          <Chip on={settings.accent === "BrE"} onClick={() => onChange({ accent: "BrE" })}>Anh (RP)</Chip>
        </div>
        <div role="group" aria-label="Tốc độ" className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-semibold text-slate-600">Tốc độ</span>
          {RATES.map((r) => <Chip key={r} on={settings.rate === r} onClick={() => onChange({ rate: r })}>{r}×</Chip>)}
        </div>
      </div>
    </section>
  );
}
