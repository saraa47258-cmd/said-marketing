import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";

export const metadata: Metadata = {
  title: "Said Marketing — نبني لك نظام تسويق واضح",
  description:
    "نساعد الشركات في عُمان على الانتقال من تسويق عشوائي إلى نظام منظم يعتمد على التخطيط، التنفيذ، وقياس النتائج.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}<BootstrapClient /></body>
    </html>
  );
}
