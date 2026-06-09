import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sample Test",
  description: "간단한 Next.js 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
