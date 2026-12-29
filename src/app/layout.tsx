import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "P2P Equipment Rental",
  description: "Bangladesh equipment rental marketplace"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
