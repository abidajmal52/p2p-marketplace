import { formatTaka } from "@/lib/format";

export default function ItemsPage() {
  return (
    <main>
      <h1>লাভের সরঞ্জাম</h1>
      <div className="card">
        <h2>Sony A7 III</h2>
        <p>Mirpur, Dhaka • Verified</p>
        <p>{formatTaka(2000)} / দিন • Deposit {formatTaka(5000)}</p>
      </div>
    </main>
  );
}
