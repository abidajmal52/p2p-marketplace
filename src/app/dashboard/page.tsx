"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ItemCard } from "@/components/item-card";
import { demoListings } from "@/lib/demo-data";
import { type DemoBooking, type DemoOwnerListing, readBookings, readFavorites, readOwnerListings } from "@/lib/demo-store";
import { formatTaka } from "@/lib/format";

type DashboardTab = "rentals" | "saved" | "gear";

export default function DashboardPage() {
  const [tab, setTab] = useState<DashboardTab>("rentals");
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [ownerListings, setOwnerListings] = useState<DemoOwnerListing[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setBookings(readBookings());
    setOwnerListings(readOwnerListings());
    setFavorites(readFavorites());
  }, []);

  const savedItems = useMemo(() => demoListings.filter((item) => favorites.includes(item.id)), [favorites]);

  return (
    <main className="dashboard-page">
      <section className="dashboard-welcome">
        <div><span className="eyebrow">YOUR LITTLE CORNER OF BHAARA</span><h1>Good to see you, <span>Rafi.</span></h1><p>Here’s what’s happening with your gear and ideas.</p></div>
        <span className="dashboard-avatar">R</span>
      </section>
      <div className="dashboard-stats"><div><span>RENTAL REQUESTS</span><strong>{bookings.length.toString().padStart(2, "0")}</strong><small>Saved in this browser</small></div><div><span>GEAR SAVED</span><strong>{favorites.length.toString().padStart(2, "0")}</strong><small>For a future project</small></div><div><span>YOUR GEAR</span><strong>{ownerListings.length.toString().padStart(2, "0")}</strong><small>Local demo drafts</small></div></div>
      <div className="dashboard-content">
        <aside className="dashboard-sidebar">
          <div className="profile-card"><span className="profile-avatar">R</span><strong>Rafi (demo profile)</strong><small>Dhaka, Bangladesh</small><span className="profile-status"><i /> Demo profile · not signed in</span></div>
          <nav className="dashboard-nav" aria-label="Dashboard sections">
            <button aria-current={tab === "rentals" ? "page" : undefined} onClick={() => setTab("rentals")} type="button"><span>▤</span> My rental requests <b>{bookings.length}</b></button>
            <button aria-current={tab === "saved" ? "page" : undefined} onClick={() => setTab("saved")} type="button"><span>♡</span> Saved gear <b>{favorites.length}</b></button>
            <button aria-current={tab === "gear" ? "page" : undefined} onClick={() => setTab("gear")} type="button"><span>✦</span> Gear I share <b>{ownerListings.length}</b></button>
          </nav>
          <Link className="sidebar-cta" href="/listings/new"><span>＋</span> List something you own</Link>
        </aside>
        <section className="dashboard-panel">
          {tab === "rentals" && <><div className="panel-heading"><div><span className="eyebrow">YOUR OUT-AND-ABOUT PLANS</span><h2>Rental requests</h2></div><Link className="button button-outline button-small" href="/items">Find more gear <span>→</span></Link></div>
            {bookings.length ? <div className="request-list">{bookings.map((booking) => <article className="request-row" key={booking.id}><span className="request-item-icon">{demoListings.find((item) => item.id === booking.listingId)?.icon ?? "✦"}</span><div className="request-info"><strong>{booking.listingName}</strong><span>{booking.startDate} through {booking.endDate} · {booking.days} day{booking.days === 1 ? "" : "s"}</span></div><div className="request-price"><strong>{formatTaka(booking.totalTk)}</strong><span>Including refundable deposit</span></div><span className="status-pill status-pending"><i /> Saved in demo</span></article>)}</div> : <div className="dashboard-empty"><span>✦</span><h3>Your next project starts here.</h3><p>When you request gear, you’ll find it here. Browse cameras, audio gear, lights and more.</p><Link className="button button-primary" href="/items">Explore the gear <span>→</span></Link></div>}
          </>}
          {tab === "saved" && <><div className="panel-heading"><div><span className="eyebrow">YOUR SHORTLIST</span><h2>Saved gear</h2></div><Link className="button button-outline button-small" href="/items">Find more <span>→</span></Link></div>
            {savedItems.length ? <div className="listing-grid saved-grid">{savedItems.map((item) => <ItemCard item={item} key={item.id} />)}</div> : <div className="dashboard-empty"><span>♡</span><h3>Keep a few ideas close.</h3><p>Tap the heart on any gear card and it’ll be waiting here.</p><Link className="button button-primary" href="/items">Browse gear <span>→</span></Link></div>}
          </>}
          {tab === "gear" && <><div className="panel-heading"><div><span className="eyebrow">SHARE A LITTLE MORE</span><h2>Gear I share</h2></div><Link className="button button-primary button-small" href="/listings/new">＋ List gear</Link></div>
            {ownerListings.length ? <div className="owner-listing-list">{ownerListings.map((listing) => <article className="owner-listing-row" key={listing.id}><span className="owner-listing-icon">✦</span><div><strong>{listing.name}</strong><span>{listing.category} · {listing.area}</span></div><span className="status-pill status-draft"><i /> Local demo draft</span><strong>{formatTaka(listing.dailyRentTk)}<small> / day</small></strong></article>)}</div> : <div className="dashboard-empty"><span>↗</span><h3>Give your gear another story.</h3><p>Share a listing preview and help a neighbor get making.</p><Link className="button button-primary" href="/listings/new">List your gear <span>→</span></Link></div>}
          </>}
        </section>
      </div>
      <p className="sample-note">Your demo requests, saved gear, and listing previews stay in local browser storage. Nothing is sent to a server.</p>
    </main>
  );
}
