import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: "Bhaara — make room for more making",
  description: "Find and share creative equipment in your neighborhood."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DemoBanner />
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <Link className="brand footer-brand" href="/"><span className="brand-mark">ভ</span><span className="brand-name">bhaara<span>.</span></span></Link>
            <p>Made for your next big idea. <span>Built for sharing in Bangladesh.</span></p>
            <nav aria-label="Footer navigation"><Link href="/items">Explore</Link><Link href="/listings/new">List gear</Link><Link href="/dashboard">Dashboard</Link><Link href="/admin/work-list">Admin preview</Link></nav>
          </div>
          <div className="footer-legal"><span>© 2026 Bhaara · Interactive demo</span><span>Sample data only — no real bookings or payments.</span></div>
        </footer>
      </body>
    </html>
  );
}
