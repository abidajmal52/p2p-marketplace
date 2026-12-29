"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/lib/demo-data";
import { saveOwnerListing } from "@/lib/demo-store";
import { formatTaka } from "@/lib/format";

export default function NewListingPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Cameras");
  const [area, setArea] = useState("");
  const [dailyRent, setDailyRent] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function submitListing(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const rent = Number(dailyRent);
    if (!Number.isFinite(rent) || rent <= 0) {
      setError("Enter a daily price greater than zero.");
      return;
    }
    saveOwnerListing({
      id: crypto.randomUUID(),
      name: title.trim(),
      category,
      area: area.trim(),
      dailyRentTk: rent,
      createdAt: new Date().toISOString()
    });
    setSubmitted(true);
  }

  return (
    <main className="listing-form-page">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/dashboard">Dashboard</Link><span>/</span><span>List your gear</span></div>
      <section className="listing-form-intro"><span className="eyebrow">LET YOUR GEAR GO PLACES</span><h1>Someone nearby<br />could use <span>your thing.</span></h1><p>Tell the neighborhood a little about what you’re sharing.</p></section>
      {submitted ? <section className="listing-submitted"><span className="success-icon">✓</span><span className="eyebrow">DEMO LISTING PREVIEW SAVED</span><h2>{title}</h2><p>Your preview is saved in this browser only. It has not been submitted to the marketplace or reviewed by an admin.</p><div className="submitted-summary"><span>{category} · {area}</span><strong>{formatTaka(Number(dailyRent))} / day</strong></div><div className="submitted-actions"><Link className="button button-primary" href="/dashboard">See your dashboard <span>→</span></Link><button className="button button-outline" onClick={() => { setSubmitted(false); setTitle(""); setArea(""); setDailyRent(""); setDescription(""); }} type="button">List another item</button></div></section> : <div className="listing-form-layout">
        <form className="listing-form-card" onSubmit={submitListing}>
          <div className="form-section-title"><span>01</span><div><h2>The basics</h2><p>Start with the details people want to know.</p></div></div>
          <label className="field-label">What are you sharing?<input maxLength={70} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Canon EOS R camera" required value={title} /></label>
          <label className="field-label">Category<select onChange={(event) => setCategory(event.target.value)} value={category}>{categories.slice(1).map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></label>
          <label className="field-label">Neighborhood<input maxLength={70} onChange={(event) => setArea(event.target.value)} placeholder="e.g. Dhanmondi, Dhaka" required value={area} /></label>
          <label className="field-label">A few words about it<textarea maxLength={400} onChange={(event) => setDescription(event.target.value)} placeholder="What condition is it in? What comes with it?" required rows={4} value={description} /></label>
          <div className="form-section-title form-section-spaced"><span>02</span><div><h2>Set a daily price</h2><p>Choose an amount that feels fair to you.</p></div></div>
          <label className="field-label">Daily rental price <span className="input-with-prefix"><span>Tk</span><input min="1" onChange={(event) => setDailyRent(event.target.value)} placeholder="1,000" required type="number" value={dailyRent} /></span></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="submit-note"><span>✳</span> Demo only: this creates a local preview, not a live marketplace listing.</div>
          <button className="button button-primary button-full" type="submit">Preview my listing <span aria-hidden="true">→</span></button>
        </form>
        <aside className="listing-side-notes"><div className="listing-tip"><span>✦</span><h3>A good listing feels like a good neighbor.</h3><p>Be clear about condition, included accessories, and any pickup details.</p></div><div className="listing-checklist"><h3>Before you share</h3><p><span>✓</span> Give it a clear, specific name</p><p><span>✓</span> Mention what comes in the box</p><p><span>✓</span> Choose a fair daily price</p><p><span>✓</span> Plan a nearby pickup</p></div><Link className="text-link" href="/dashboard">Back to dashboard <span>→</span></Link></aside>
      </div>}
    </main>
  );
}
