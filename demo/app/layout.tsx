import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { AppNav } from "@/components/AppNav";
import { LocalApiProvider } from "@demo/lib/LocalApiProvider";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Roadmap Tutor — Demo",
  description: "Bản demo tĩnh: lộ trình A1 → C2, tutor chấm theo quy tắc, ôn tập ngắt quãng và sổ lỗi lưu trong trình duyệt.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#5643e0" };

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700", "800"], variable: "--font-be", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className={`h-full antialiased ${font.variable}`}>
      <body className="flex min-h-full flex-col text-slate-900">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <LocalApiProvider>
          <div data-chrome className="bg-lemon px-4 py-2 text-center text-sm font-medium text-amber-950">
            Bản demo: tutor chấm theo quy tắc (chưa có AI thật), tiến độ chỉ lưu trong trình duyệt này.
          </div>
          <AppNav />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:pb-10">{children}</main>
        </LocalApiProvider>
      </body>
    </html>
  );
}
