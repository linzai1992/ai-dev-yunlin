import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeBanana AI Studio",
  description: "Clean & modern web development template - Optimized for AI-driven development with Next.js 15 + TypeScript + Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}