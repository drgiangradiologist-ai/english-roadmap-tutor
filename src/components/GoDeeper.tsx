import Link from "next/link";
import { getGrammarTopic } from "@/content/grammar/topics";
import { LESSON_LINKS } from "@/content/links";
import { getPronTopic } from "@/content/pronunciation";

/** Grammar and pronunciation lessons behind a roadmap lesson. */
export function GoDeeper({ lessonId }: { lessonId: string }) {
  const { grammar = [], pronunciation = [] } = LESSON_LINKS[lessonId] ?? {};
  const links = [
    ...grammar.map((id) => ({ topic: getGrammarTopic(id), base: "/grammar", icon: "🧩" })),
    ...pronunciation.map((id) => ({ topic: getPronTopic(id), base: "/pronunciation", icon: "👄" })),
  ];
  if (!links.length) return null;
  return (
    <section className="card space-y-2">
      <h3 className="font-semibold">Học sâu hơn</h3>
      <ul className="flex flex-wrap gap-2">{links.map(({ topic, base, icon }) => topic && <li key={topic.id}><Link href={`${base}/${topic.slug}`} className="chip min-h-10 border-2 border-brand-200 bg-white text-brand-700 hover:bg-brand-50"><span aria-hidden className="mr-1">{icon}</span>{topic.title_vi}</Link></li>)}</ul>
    </section>
  );
}
