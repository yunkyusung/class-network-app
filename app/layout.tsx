import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '학급 관계 네트워크 분석',
  description: '학생들 간의 관계를 분석하여 소셜 네트워크로 시각화하는 도구',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}