"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DemoListing } from "@/lib/demo-data";
import { formatTaka } from "@/lib/format";
import { readFavorites, toggleFavorite } from "@/lib/demo-store";

export function ItemCard({ item }: { item: DemoListing }) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(readFavorites().includes(item.id));
  }, [item.id]);

  function onFavorite() {
    setFavorite(toggleFavorite(item.id).includes(item.id));
  }

  return (
    <article className="item-card">
      <div className={`item-art art-${item.color}`}>
        <span className="item-art-emoji" aria-hidden="true">{item.icon}</span>
        <span className="item-category-pill">{item.category}</span>
        <button
          aria-label={favorite ? `Remove ${item.name} from saved gear` : `Save ${item.name}`}
          aria-pressed={favorite}
          className={`favorite-button${favorite ? " is-favorite" : ""}`}
          onClick={onFavorite}
          type="button"
        >{favorite ? "♥" : "♡"}</button>
      </div>
      <div className="item-card-body">
        <div className="item-title-row">
          <Link className="item-title" href={`/items/${item.id}`}>{item.name}</Link>
          <span className="item-rating">★ {item.rating.toFixed(1)}</span>
        </div>
        <p className="item-location"><span aria-hidden="true">⌖</span> {item.area} <span>· {item.reviews} reviews</span></p>
        <div className="item-card-footer">
          <p><strong>{formatTaka(item.dailyRentTk)}</strong><span> / day</span></p>
          <Link className="text-link" href={`/items/${item.id}`}>View details <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}
