import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "To-do list",
  description: "A simple to-do list built with Next.js, Express and Prisma",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
