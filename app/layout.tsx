import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = { title: { default: "KataSense", template: "%s｜KataSense" }, description: "可追溯、重隱私的 Kata 人工訓練回饋原型" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant" data-scroll-behavior="smooth"><body><AppShell>{children}</AppShell></body></html>;
}
