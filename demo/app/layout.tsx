import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { LocalApiProvider } from "@demo/lib/LocalApiProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Roadmap Tutor — Demo",
  description: "Bản demo tĩnh: lộ trình A1 → C2, tutor chấm theo quy tắc, ôn tập ngắt quãng và sổ lỗi lưu trong trình duyệt.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const NAV = [
  { href: "/roadmap", label: "Lộ trình" },
  { href: "/speaking", label: "Nói & Phát âm" },
  { href: "/writing", label: "Viết" },
  { href: "/review", label: "Ôn tập & Sổ lỗi" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <LocalApiProvider>
          <div className="bg-amber-100 px-4 py-1.5 text-center text-xs text-amber-900">
            Bản demo tĩnh: tutor chấm theo quy tắc (chưa có AI thật), tiến độ chỉ lưu trong trình duyệt này.
          </div>
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
              <Link href="/" className="font-bold text-brand-700">Roadmap Tutor</Link>
              <nav className="flex flex-1 gap-1 overflow-x-auto text-sm">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900">{n.label}</Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
        </LocalApiProvider>
      </body>
    </html>
  );
}
