"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ItemCard } from "@/components/item-card";
import { categories, demoListings } from "@/lib/demo-data";
import { readFavorites } from "@/lib/demo-store";

export default function ItemsPage() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("Any neighborhood");
  const [category, setCategory] = useState("All gear");
  const [sort, setSort] = useState("recommended");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setArea(params.get("area") ?? "Any neighborhood");
    const requestedCategory = params.get("category");
    if (requestedCategory && categories.some((option) => option.name === requestedCategory)) {
      setCategory(requestedCategory);
    }
    setSavedIds(readFavorites());
  }, []);

  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = demoListings.filter((item) => {
      const matchesQuery = !normalizedQuery || `${item.name} ${item.category} ${item.area} ${item.owner}`.toLowerCase().includes(normalizedQuery);
      const matchesArea = area === "Any neighborhood" || item.area.toLowerCase().includes(area.toLowerCase());
      const matchesCategory = category === "All gear" || item.category === category;
      const matchesSaved = !showSavedOnly || savedIds.includes(item.id);
      return matchesQuery && matchesArea && matchesCategory && matchesSaved;
    });
    if (sort === "price-low") return filtered.sort((a, b) => a.dailyRentTk - b.dailyRentTk);
    if (sort === "price-high") return filtered.sort((a, b) => b.dailyRentTk - a.dailyRentTk);
    if (sort === "rating") return filtered.sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [area, category, query, savedIds, showSavedOnly, sort]);

  return (
    <main className="catalog-page">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Explore gear</span></div>
      <section className="catalog-intro">
        <div><span className="eyebrow">MADE FOR YOUR NEXT BIG IDEA</span><h1>Find your next<br /><span>favorite thing.</span></h1><p>Good gear, shared by people just around the corner.</p></div>
        <div className="catalog-intro-sticker"><span>✦</span><strong>Borrow<br />brilliantly.</strong></div>
      </section>
      <section className="catalog-controls" aria-label="Search and filter gear">
        <label className="catalog-search"><span aria-hidden="true">⌕</span><input aria-label="Search equipment" onChange={(event) => setQuery(event.target.value)} placeholder="Try “camera” or “Mirpur”" value={query} /><kbd>⌘ K</kbd></label>
        <label className="select-control"><span>Neighborhood</span><select aria-label="Filter by neighborhood" onChange={(event) => setArea(event.target.value)} value={area}><option>Any neighborhood</option><option>Mirpur</option><option>Dhanmondi</option><option>Uttara</option><option>Banani</option><option>Mohammadpur</option><option>Gulshan</option><option>Bashundhara</option><option>Lalmatia</option></select></label>
        <label className="select-control"><span>Sort by</span><select aria-label="Sort listings" onChange={(event) => setSort(event.target.value)} value={sort}><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label>
        <button aria-pressed={showSavedOnly} className={`saved-filter${showSavedOnly ? " saved-filter-active" : ""}`} onClick={() => { setSavedIds(readFavorites()); setShowSavedOnly(!showSavedOnly); }} type="button">♡ <span>Saved</span></button>
      </section>
      <div className="category-chips" aria-label="Filter by category">
        {categories.map((option) => <button aria-pressed={category === option.name} className={`category-chip${category === option.name ? " category-chip-active" : ""}`} key={option.name} onClick={() => setCategory(option.name)} type="button"><span aria-hidden="true">{option.icon}</span>{option.name}</button>)}
      </div>
      <div className="results-heading"><div><h2>{showSavedOnly ? "Your saved gear" : category === "All gear" ? "A little bit of everything" : category}</h2><p>{visibleItems.length} {visibleItems.length === 1 ? "good find" : "good finds"} near you</p></div><Link className="results-location" href="/listings/new"><span aria-hidden="true">＋</span> Have gear to share?</Link></div>
      {visibleItems.length ? <div className="listing-grid catalog-grid">{visibleItems.map((item) => <ItemCard item={item} key={item.id} />)}</div> : (
        <div className="empty-state"><span className="empty-state-icon">⌕</span><h3>No gear found just yet</h3><p>Try a different search, neighborhood, or category.</p><button className="button button-outline" onClick={() => { setQuery(""); setArea("Any neighborhood"); setCategory("All gear"); setShowSavedOnly(false); }} type="button">Clear filters</button></div>
      )}
      <p className="sample-note">These are sample listings for the interactive demo. Real inventory is not connected yet.</p>
    </main>
  );
}
