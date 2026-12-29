"use client";

import Link from "next/link";
import { useState } from "react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Bhaara home">
          <span className="brand-mark">ভ</span>
          <span className="brand-name">bhaara<span>.</span></span>
        </Link>
        <nav className={`main-nav${menuOpen ? " main-nav-open" : ""}`} aria-label="Main navigation">
          <Link href="/items" onClick={() => setMenuOpen(false)}>Explore gear</Link>
          <Link href="/dashboard" onClick={() => setMenuOpen(false)}>My dashboard</Link>
          <Link className="nav-mobile-only" href="/admin/work-list" onClick={() => setMenuOpen(false)}>Admin demo</Link>
        </nav>
        <div className="header-actions">
          <Link className="button button-outline button-small owner-cta" href="/listings/new">List your gear <span aria-hidden="true">↗</span></Link>
          <Link className="avatar-link" href="/dashboard" aria-label="Open dashboard">R</Link>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
