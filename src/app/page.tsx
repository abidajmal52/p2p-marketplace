import Link from "next/link";
import { demoListings, categories } from "@/lib/demo-data";
import { formatTaka } from "@/lib/format";
import { ItemCard } from "@/components/item-card";

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="live-dot" /> DHAKA’S COMMUNITY GEAR-SHARING MARKETPLACE</span>
          <h1>Make room for<br />more <span>making.</span></h1>
          <p className="hero-description">The gear you need, from people nearby. Rent cameras, tools and creative equipment without buying it all.</p>
          <form action="/items" className="hero-search">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input aria-label="Search gear" name="q" placeholder="What are you looking for?" />
            </label>
            <label className="location-field">
              <span aria-hidden="true">⌖</span>
              <select aria-label="Choose area" name="area" defaultValue="Dhaka">
                <option>Dhaka</option>
                <option>Mirpur</option>
                <option>Dhanmondi</option>
                <option>Uttara</option>
                <option>Gulshan</option>
              </select>
            </label>
            <button className="button button-primary search-submit" type="submit">Find gear <span aria-hidden="true">→</span></button>
          </form>
          <div className="hero-trust"><span className="avatar-stack"><i>K</i><i>N</i><i>R</i></span><span><strong>Made for your next big idea.</strong><br />A little more local. A lot more possible.</span></div>
        </div>
        <div className="hero-visual" aria-label="Camera available for rent">
          <div className="hero-blob" />
          <div className="hero-sun" />
          <div className="hero-camera" role="img" aria-label="Camera illustration">📷</div>
          <div className="float-card float-card-top"><span className="float-icon">✦</span><span><strong>Good gear, close by</strong><small>Shared by your community</small></span></div>
          <div className="float-card float-card-bottom"><span className="float-check">✓</span><span><strong>Simple, friendly rentals</strong><small>Find it · book it · make it</small></span></div>
          <span className="hero-sticker">Create<br />more ✳</span>
        </div>
      </section>

      <section className="section category-section" aria-labelledby="category-title">
        <div className="section-heading">
          <div><span className="eyebrow">A GOOD PLACE TO START</span><h2 id="category-title">What are you making?</h2></div>
          <Link className="text-link" href="/items">Browse all gear <span aria-hidden="true">→</span></Link>
        </div>
        <div className="category-grid">
          {categories.slice(1).map((category, index) => (
            <Link className={`category-tile category-tone-${index + 1}`} href={`/items?category=${encodeURIComponent(category.name)}`} key={category.name}>
              <span className="category-icon" aria-hidden="true">{category.icon}</span>
              <span>{category.name}</span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div><span className="eyebrow">GOOD GEAR, GOOD PEOPLE</span><h2 id="featured-title">Loved around the neighborhood</h2></div>
          <Link className="text-link" href="/items">See everything <span aria-hidden="true">→</span></Link>
        </div>
        <div className="listing-grid">
          {demoListings.slice(0, 4).map((item) => <ItemCard item={item} key={item.id} />)}
        </div>
      </section>

      <section className="community-panel">
        <div className="community-art" aria-hidden="true"><span>✦</span><span>↗</span><span>◒</span></div>
        <div><span className="eyebrow">YOUR GEAR CAN GO PLACES</span><h2>Good gear deserves<br />to get out more.</h2><p>Share what you own, earn a little on the side, and help someone bring an idea to life.</p></div>
        <Link className="button button-light" href="/listings/new">List your gear <span aria-hidden="true">→</span></Link>
      </section>

      <section className="how-section section">
        <div className="section-heading"><div><span className="eyebrow">NO BIG PRODUCTION</span><h2>Good things, made simple.</h2></div></div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><span className="step-icon">⌕</span><h3>Find your thing</h3><p>Browse useful gear shared by people in your neighborhood.</p></article>
          <article className="step-card"><span className="step-number">02</span><span className="step-icon">↗</span><h3>Make a plan</h3><p>Choose your dates and send a clear rental request.</p></article>
          <article className="step-card"><span className="step-number">03</span><span className="step-icon">✳</span><h3>Go make something</h3><p>Pick up nearby, make your thing, and bring it back on time.</p></article>
        </div>
      </section>

      <section className="home-bottom-cta"><div><span className="eyebrow">LESS STUFF. MORE STORIES.</span><h2>Your next idea is closer than you think.</h2></div><Link className="button button-primary" href="/items">Explore the marketplace <span aria-hidden="true">→</span></Link><small>Sample daily prices start at {formatTaka(600)}.</small></section>
    </main>
  );
}
