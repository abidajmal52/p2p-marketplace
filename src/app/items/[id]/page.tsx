"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { demoListings } from "@/lib/demo-data";
import { formatTaka } from "@/lib/format";
import { saveBooking } from "@/lib/demo-store";

function localDate(daysFromToday: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function ItemDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const item = demoListings.find((listing) => listing.id === params.id);
  const [startDate, setStartDate] = useState(localDate(1));
  const [endDate, setEndDate] = useState(localDate(1));
  const [purpose, setPurpose] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const days = useMemo(() => {
    if (!startDate || !endDate) return 0;
    return Math.floor((new Date(`${endDate}T12:00:00`).getTime() - new Date(`${startDate}T12:00:00`).getTime()) / 86400000) + 1;
  }, [endDate, startDate]);

  if (!item) {
    return <main className="not-found"><span className="eyebrow">NOT AROUND HERE</span><h1>That piece of gear wandered off.</h1><p>Try another item from the marketplace.</p><Link className="button button-primary" href="/items">Browse all gear</Link></main>;
  }
  const listing = item;

  function requestBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (days < 1 || days > 7) {
      setError("Choose a date range from 1 to 7 days.");
      return;
    }
    if (purpose.trim().length < 3) {
      setError("Tell the owner a little about what you’re making (at least 3 characters).");
      return;
    }
    saveBooking({
      id: crypto.randomUUID(),
      listingId: listing.id,
      listingName: listing.name,
      startDate,
      endDate,
      days,
      totalTk: listing.dailyRentTk * days + listing.depositTk,
      status: "Request sent",
      createdAt: new Date().toISOString()
    });
    setMessage("Demo request saved in this browser. It has not been sent to an owner.");
  }

  return (
    <main className="detail-page">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/items">Explore gear</Link><span>/</span><span>{item.name}</span></div>
      <div className="detail-layout">
        <section className="detail-main">
          <div className={`detail-art art-${item.color}`}><span aria-hidden="true">{item.icon}</span><small>{item.category} · Sample listing</small><span className="detail-art-spark">✦</span></div>
          <div className="detail-title-block"><div><span className="eyebrow">{item.category.toUpperCase()} · {item.area.toUpperCase()}</span><h1>{item.name}</h1></div><span className="detail-rating">★ {item.rating.toFixed(1)} <small>({item.reviews} reviews)</small></span></div>
          <div className="owner-strip"><span className="owner-avatar">{item.owner.charAt(0)}</span><div><strong>{item.owner}</strong><span>{item.verified ? "✓ Community profile" : "Community member"} · {item.area}</span></div><span className="owner-badge">NEARBY</span></div>
          <section className="detail-section"><h2>A little about this gear</h2><p>{item.description}</p></section>
          <section className="detail-section"><h2>What comes with it</h2><ul className="included-list">{item.includes.map((included) => <li key={included}><span>✓</span>{included}</li>)}</ul></section>
          <div className="pickup-note"><span>⌖</span><div><strong>Easy local pickup</strong><p>Arrange a convenient meetup with the owner after a request is confirmed.</p></div></div>
        </section>
        <aside className="booking-card">
          <div className="booking-price"><strong>{formatTaka(item.dailyRentTk)}</strong><span> / day</span><span className="price-rating">★ {item.rating.toFixed(1)}</span></div>
          <form onSubmit={requestBooking}>
            <div className="date-fields">
              <label>Pick-up date<input min={localDate(0)} onChange={(event) => setStartDate(event.target.value)} required type="date" value={startDate} /></label>
              <label>Return date<input min={startDate || localDate(0)} onChange={(event) => setEndDate(event.target.value)} required type="date" value={endDate} /></label>
            </div>
            <label className="field-label">What are you making?<textarea maxLength={240} onChange={(event) => setPurpose(event.target.value)} placeholder="A short note for the owner..." required rows={3} value={purpose} /></label>
            <div className="cost-breakdown">
              <div><span>{formatTaka(item.dailyRentTk)} × {Math.max(days, 0)} {days === 1 ? "day" : "days"}</span><strong>{formatTaka(item.dailyRentTk * Math.max(days, 0))}</strong></div>
              <div><span>Refundable deposit</span><strong>{formatTaka(item.depositTk)}</strong></div>
              <div className="cost-total"><span>Demo total</span><strong>{formatTaka(item.dailyRentTk * Math.max(days, 0) + item.depositTk)}</strong></div>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {message && <div className="form-success" role="status"><strong>Request saved</strong><span>{message}</span><Link href="/dashboard">View dashboard →</Link></div>}
            <button className="button button-primary button-full" type="submit">Request to rent <span aria-hidden="true">→</span></button>
            <p className="form-footnote">No payment is taken in this demo.</p>
          </form>
          <div className="booking-safety"><span>✳</span><p><strong>Friendly reminder</strong><br />Check the gear together at pickup and agree on a return time.</p></div>
        </aside>
      </div>
      <section className="related-section"><div className="section-heading"><div><span className="eyebrow">KEEP THE IDEAS COMING</span><h2>More good gear nearby</h2></div><Link className="text-link" href="/items">Browse all <span aria-hidden="true">→</span></Link></div><div className="related-links">{demoListings.filter((listing) => listing.id !== item.id).slice(0, 3).map((listing) => <Link href={`/items/${listing.id}`} key={listing.id}><span className={`related-icon art-${listing.color}`}>{listing.icon}</span><span><strong>{listing.name}</strong><small>{listing.area}</small></span><b>→</b></Link>)}</div></section>
      <button className="detail-back-button" onClick={() => router.back()} type="button">← Back</button>
    </main>
  );
}
