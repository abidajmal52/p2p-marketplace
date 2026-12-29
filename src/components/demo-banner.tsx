export function DemoBanner() {
  return (
    <div className="demo-banner">
      <span className="demo-dot" />
      <span><strong>Interactive demo</strong> · sample gear and actions are saved only in this browser</span>
      <a href="/admin/work-list">Admin preview <span aria-hidden="true">→</span></a>
    </div>
  );
}
