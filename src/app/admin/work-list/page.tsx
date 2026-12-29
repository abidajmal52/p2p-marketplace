"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const initialTasks = [
  { id: "task-1", type: "Identity review", label: "NID_CHECK", item: "Renter profile · Rafi A.", age: "12 min ago", sla: "Due in 23h", state: "Pending" },
  { id: "task-2", type: "Listing review", label: "LISTING_CHECK", item: "Sony A7 III · Karim H.", age: "1 hour ago", sla: "Due in 23h", state: "Pending" },
  { id: "task-3", type: "Payment issue", label: "PAYMENT_ISSUE", item: "Booking BR-2026-104281", age: "3 hours ago", sla: "Due in 21h", state: "In review" },
  { id: "task-4", type: "Dispute report", label: "DISPUTE_REPORT", item: "Return · Canon EOS R", age: "Yesterday", sla: "Overdue", state: "Pending" }
];

export default function WorkListPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All tasks");
  const filtered = useMemo(() => tasks.filter((task) => filter === "All tasks" || task.type === filter), [filter, tasks]);

  function reviewTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, state: task.state === "Reviewed (demo)" ? "Pending" : "Reviewed (demo)" } : task));
  }

  return (
    <main className="admin-page">
      <div className="admin-topline"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Admin preview</span></div><span className="admin-demo-badge"><i /> SAMPLE WORK QUEUE</span></div>
      <section className="admin-heading"><div><span className="eyebrow">KEEP THE LITTLE THINGS MOVING</span><h1>Good morning, <span>admin.</span></h1><p>A sample view of the team’s day-to-day review queue.</p></div><div className="admin-date"><span>MONDAY</span><strong>29</strong><small>DECEMBER 2026</small></div></section>
      <div className="admin-metrics"><article><span>OPEN TASKS</span><strong>{tasks.filter((task) => task.state !== "Reviewed (demo)").length.toString().padStart(2, "0")}</strong><small>Across all queues</small></article><article><span>IDENTITY REVIEWS</span><strong>{tasks.filter((task) => task.label === "NID_CHECK" && task.state !== "Reviewed (demo)").length.toString().padStart(2, "0")}</strong><small>Handle with care</small></article><article><span>NEEDS ATTENTION</span><strong>{tasks.filter((task) => task.sla === "Overdue" && task.state !== "Reviewed (demo)").length.toString().padStart(2, "0")}</strong><small>Past target time</small></article><article className="admin-sla-card"><span>TEAM PROMISE</span><strong>24h</strong><small>Target review window</small></article></div>
      <section className="admin-queue">
        <div className="admin-queue-heading"><div><span className="eyebrow">ONE THING AT A TIME</span><h2>Work queue <span>{filtered.length}</span></h2></div><button className="button button-outline button-small" onClick={() => setTasks(initialTasks)} type="button">Reset demo</button></div>
        <div className="admin-filters" role="group" aria-label="Filter work queue">{["All tasks", "Identity review", "Listing review", "Payment issue", "Dispute report"].map((item) => <button aria-pressed={filter === item} className={filter === item ? "admin-filter-active" : ""} key={item} onClick={() => setFilter(item)} type="button">{item}</button>)}</div>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>TYPE</th><th>ITEM</th><th>ARRIVED</th><th>TARGET</th><th>STATUS</th><th>DEMO ACTION</th></tr></thead><tbody>{filtered.map((task) => <tr key={task.id}><td><span className={`task-type task-${task.label.toLowerCase()}`}>{task.label}</span></td><td><strong>{task.item}</strong><small>{task.type}</small></td><td>{task.age}</td><td><span className={task.sla === "Overdue" ? "sla-overdue" : ""}>{task.sla}</span></td><td><span className={`admin-status${task.state.startsWith("Reviewed") ? " admin-status-reviewed" : ""}`}><i />{task.state}</span></td><td><button className="table-action" onClick={() => reviewTask(task.id)} type="button">{task.state.startsWith("Reviewed") ? "Undo" : "Mark reviewed"} <span>→</span></button></td></tr>)}</tbody></table></div>
        {filtered.length === 0 && <div className="empty-state"><h3>No matching demo tasks</h3><p>Choose another queue to take a look.</p></div>}
        <p className="sample-note">This page uses sample tasks and temporary UI state. It does not read or update real admin work.</p>
      </section>
      <div className="admin-privacy"><span>♧</span><p><strong>A note on sensitive work</strong><br />Real identity and payment reviews need authenticated, audited admin access. This preview contains no real customer data.</p></div>
    </main>
  );
}
