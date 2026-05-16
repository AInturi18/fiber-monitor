export default function AlertPanel({ alerts }) {
  const fails = alerts.filter(a => a.status === "FAIL");
  const warns = alerts.filter(a => a.status === "WARN");

  const badge = (status) => ({
    background: status === "FAIL" ? "#fef2f2" : "#fffbeb",
    color: status === "FAIL" ? "#dc2626" : "#d97706",
    border: `1px solid ${status === "FAIL" ? "#fca5a5" : "#fcd34d"}`,
  });

  return (
    <div className="panel">
      <h2>🚨 Active Alerts</h2>
      <p className="panel-sub">{fails.length} failing · {warns.length} warnings</p>
      <div className="alert-list">
        {alerts.length === 0 && <p className="no-alerts">✅ All links passing</p>}
        {alerts.map(a => (
          <div key={a.test_id} className="alert-item">
            <div className="alert-left">
              <span className="alert-badge" style={badge(a.status)}>{a.status}</span>
              <div>
                <div className="alert-title">{a.site} · {a.rack} · {a.port}</div>
                <div className="alert-sub">{a.test_date?.slice(0, 10)}</div>
              </div>
            </div>
            <div className="alert-loss" style={{ color: a.status === "FAIL" ? "#dc2626" : "#d97706" }}>
              {a.loss_db} dB
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
