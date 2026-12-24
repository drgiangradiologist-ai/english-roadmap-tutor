import { notFound } from "next/navigation";
import { CHEAT_SHEET_TABS, CheatSheetView } from "@/components/grammar/CheatSheetView";

export function generateStaticParams() {
  return CHEAT_SHEET_TABS.map((t) => ({ sheet: t.slug }));
}

export default async function CheatSheetPage({ params }: { params: Promise<{ sheet: string }> }) {
  const { sheet } = await params;
  if (!CHEAT_SHEET_TABS.some((t) => t.slug === sheet)) notFound();
  return <CheatSheetView slug={sheet} />;
}
