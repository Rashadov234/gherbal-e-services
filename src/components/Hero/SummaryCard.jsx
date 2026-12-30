export default function SummaryCard({ label, accentColor, isDate = false, children }) {
  return (
    <div className="summary-card" style={{ '--accent-color': accentColor }}>
      <dd className={isDate ? 'is-date' : undefined}>{children}</dd>
      <dt>{label}</dt>
    </div>
  );
}
