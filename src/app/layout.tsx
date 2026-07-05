import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ITLegend Course Player",
  description: "Course player page — take-home task for IT Legend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
