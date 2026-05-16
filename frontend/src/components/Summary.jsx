export default function Summary({ data }) {
  if (!data) return null;
  const passRate = data.total ? ((data.PASS / data.total) * 100).toFixed(1) : 0;

  const cards = [
    { label: "Total Links", value: data.total, color: "#2563eb", bg: "#eff6ff" },
    { label: "Passing", value: data.PASS, color: "#16a34a", bg: "#f0fdf4" },
    { label: "Warnings", value: data.WARN, color: "#d97706", bg: "#fffbeb" },
    { label: "Failing", value: data.FAIL, color: "#dc2626", bg: "#fef2f2" },
    { label: "Pass Rate", value: `${passRate}%`, color: "#7c3aed", bg: "#f5f3ff" },
  ];

  return (
    <div className="summary">
      {cards.map(c => (
        <div key={c.label} className="card" style={{ background: c.bg, borderTop: `4px solid ${c.color}` }}>
          <div className="card-value" style={{ color: c.color }}>{c.value}</div>
          <div className="card-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
