import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700", "800"], variable: "--font-be", display: "swap" });

export const metadata: Metadata = {
  title: "English Roadmap Tutor",
  description: "Lộ trình học tiếng Anh A1 → C2 với trợ lý AI, ôn tập ngắt quãng và sổ lỗi.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#5643e0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" suppressHydrationWarning className={`h-full antialiased ${font.variable}`}>
      <body className="flex min-h-full flex-col text-slate-900">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
