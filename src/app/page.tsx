import { formatTaka } from "@/lib/format";

export default function HomePage() {
  return (
    <main>
      <h1>সরঞ্জাম ভাড়া</h1>
      <p>Bangla-first P2P equipment rental marketplace</p>
      <section className="card">
        <h2>ক্যামেরা ভাড়া দিন বা নিন</h2>
        <p>Example camera: Sony A7 III — {formatTaka(2000)} / দিন</p>
        <a href="/items"><button>আইটেম দেখুন</button></a>
      </section>
    </main>
  );
}
