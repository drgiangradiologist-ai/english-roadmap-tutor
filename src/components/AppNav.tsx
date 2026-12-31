"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchButton } from "./search/SearchButton";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/today", label: "Hôm nay", icon: "☀️", match: ["/today"] },
  { href: "/roadmap", label: "Lộ trình", icon: "🗺️", match: ["/roadmap", "/lesson", "/onboarding"] },
  { href: "/grammar", label: "Ngữ pháp", icon: "🧩", match: ["/grammar"] },
  { href: "/vocabulary", label: "Từ vựng", icon: "🃏", match: ["/vocabulary"] },
  { href: "/pronunciation", label: "Phát âm", icon: "👄", match: ["/pronunciation"] },
  { href: "/practice", label: "Luyện tập", icon: "🎯", match: ["/practice", "/speaking", "/writing", "/review"] },
] as const;

function isActive(pathname: string, match: readonly string[]) {
  return match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

/**
 * Top bar on every screen; the section links sit in the top bar on desktop and in a
 * bottom tab bar on phones. The current page is marked with aria-current.
 */
export function AppNav(props: { homeHref?: string; right?: React.ReactNode }) {
  return <AppNavBar {...props} pathname={usePathname() ?? "/"} />;
}

/** Same bar without reading the URL (used as the prerendered Suspense fallback). */
export function AppNavBar({ homeHref = "/", right, pathname }: { homeHref?: string; right?: React.ReactNode; pathname: string }) {
  return (
    <>
      <header data-chrome className="sticky top-0 z-30 border-b border-brand-100/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href={homeHref} className="flex items-center gap-2 text-lg font-extrabold text-brand-700">
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-2xl bg-brand-600 text-white">R</span>
            <span className="whitespace-nowrap md:hidden lg:inline">Roadmap Tutor</span>
          </Link>
          <nav aria-label="Mục chính" className="ml-4 hidden flex-1 gap-1 md:flex">
            {NAV.map((n) => {
              const active = isActive(pathname, n.match);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-2xl px-2.5 py-2 text-sm font-semibold transition lg:text-base ${active ? "bg-brand-600 text-white shadow-md shadow-brand-500/25" : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2"><SearchButton active={isActive(pathname, ["/search"])} /><ThemeToggle />{right}</div>
        </div>
      </header>
      <nav
        data-chrome
        aria-label="Mục chính (di động)"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-6">
          {NAV.map((n) => {
            const active = isActive(pathname, n.match);
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`my-1.5 flex flex-col items-center gap-0.5 whitespace-nowrap rounded-2xl py-1.5 text-[0.68rem] max-[350px]:text-[0.64rem] max-[350px]:tracking-tighter min-[400px]:mx-0.5 min-[400px]:text-xs font-semibold transition ${active ? "bg-brand-100 text-brand-800" : "text-slate-600"}`}
                >
                  <span aria-hidden className={`text-xl transition-transform ${active ? "scale-110" : ""}`}>{n.icon}</span>
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
