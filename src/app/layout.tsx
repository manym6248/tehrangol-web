import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: "تهران‌گل | گل برای لحظه‌های مهم",
  description: "نسخهٔ نمایشی فروشگاه تهران‌گل؛ انتخاب گل برای هر مناسبت.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
