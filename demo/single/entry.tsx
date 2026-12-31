import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { usePathname } from "next/navigation";
import { AppNav } from "@/components/AppNav";
import { CHEAT_SHEET_TABS, CheatSheetView } from "@/components/grammar/CheatSheetView";
import { GrammarLessonView } from "@/components/grammar/GrammarLessonView";
import { NotFoundScreen } from "@/components/NotFoundScreen";
import { PronLessonView } from "@/components/pronunciation/PronLessonView";
import { getGrammarLessonBySlug } from "@/content/grammar";
import { getPronLesson, getPronTopicBySlug } from "@/content/pronunciation";
import { ErrorCatcher } from "@demo/lib/DemoError";
import { LocalApiProvider } from "@demo/lib/LocalApiProvider";
import Home from "@demo/app/page";
import GrammarPage from "@demo/app/grammar/page";
import { DemoLesson } from "@demo/app/lesson/[lessonId]/lesson-view";
import OnboardingPage from "@demo/app/onboarding/page";
import PronunciationPage from "@demo/app/pronunciation/page";
import PracticePage from "@demo/app/practice/page";
import ReviewPage from "@demo/app/review/page";
import RoadmapPage from "@demo/app/roadmap/page";
import SearchPage from "@demo/app/search/page";
import SpeakingPage from "@demo/app/speaking/page";
import TodayPage from "@demo/app/today/page";
import VocabularyPage from "@demo/app/vocabulary/page";
import WritingPage from "@demo/app/writing/page";

/** Same pages as demo/app, bundled into one HTML file that opens without a server. */
const PAGES: Record<string, React.ComponentType> = {
  "/": Home,
  "/grammar": GrammarPage,
  "/onboarding": OnboardingPage,
  "/practice": PracticePage,
  "/pronunciation": PronunciationPage,
  "/review": ReviewPage,
  "/roadmap": RoadmapPage,
  "/search": SearchPage,
  "/speaking": SpeakingPage,
  "/today": TodayPage,
  "/vocabulary": VocabularyPage,
  "/writing": WritingPage,
};

function Page({ path }: { path: string }) {
  const Static = PAGES[path];
  if (Static) return <Static />;
  const [, section, a, b] = path.split("/");
  if (section === "lesson" && a) return <DemoLesson lessonId={a} />;
  if (section === "grammar" && a === "cheat-sheets" && CHEAT_SHEET_TABS.some((t) => t.slug === b)) return <CheatSheetView slug={b} />;
  if (section === "grammar" && a) {
    const lesson = getGrammarLessonBySlug(a);
    if (lesson) return <GrammarLessonView lessonId={lesson.id} />;
  }
  if (section === "pronunciation" && a) {
    const topic = getPronTopicBySlug(a);
    if (topic && getPronLesson(topic.id)) return <PronLessonView lessonId={topic.id} />;
  }
  return <NotFoundScreen />;
}

function App() {
  const path = usePathname();
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  return (
    <LocalApiProvider>
      <div data-chrome className="bg-lemon px-4 py-2 text-center text-sm font-medium text-amber-950">
        Bản demo: tutor chấm theo quy tắc (chưa có AI thật), tiến độ chỉ lưu trong trình duyệt này.
      </div>
      <AppNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:pb-10"><ErrorCatcher key={path}><Page path={path} /></ErrorCatcher></main>
    </LocalApiProvider>
  );
}

// The hash holds the route, so in-page links ("#section") scroll instead of changing it.
document.addEventListener("click", (e) => {
  const href = (e.target as Element).closest?.("a")?.getAttribute("href");
  if (!href?.startsWith("#") || href.startsWith("#/")) return;
  e.preventDefault();
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
});

createRoot(document.getElementById("root")!).render(<App />);
