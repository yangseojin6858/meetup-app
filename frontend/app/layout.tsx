import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "모임한칸",
  description: "러닝, 웹 개발, 독서까지 내 취향에 맞는 소모임을 찾아보세요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
