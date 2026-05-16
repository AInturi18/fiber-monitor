import { useState } from "react";

const STATUS_STYLE = {
  PASS: { background: "#f0fdf4", color: "#16a34a" },
  WARN: { background: "#fffbeb", color: "#d97706" },
  FAIL: { background: "#fef2f2", color: "#dc2626" },
};

export default function LinkTable({ links }) {
  const [search, setSearch] = useState("");

  const filtered = links.filter(l =>
    [l.site, l.rack, l.port, l.status, l.test_id]
      .join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="panel">
      <div className="table-header">
        <h2>📋 All Fiber Links</h2>
        <input
          className="search"
          placeholder="Search by site, rack, port, status..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Test ID</th>
              <th>Site</th>
              <th>Rack</th>
              <th>Port</th>
              <th>Loss (dB)</th>
              <th>Length (m)</th>
              <th>Status</th>
              <th>Date</th>
              <th>Instrument</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(l => (
              <tr key={l.test_id}>
                <td>{l.test_id}</td>
                <td>{l.site}</td>
                <td>{l.rack}</td>
                <td>{l.port}</td>
                <td><strong>{l.loss_db}</strong></td>
                <td>{l.length_m}</td>
                <td>
                  <span className="status-badge" style={STATUS_STYLE[l.status] || {}}>
                    {l.status}
                  </span>
                </td>
                <td>{l.test_date?.slice(0, 10)}</td>
                <td>{l.instrument}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} style={{ textAlign: "center", padding: "2rem", color: "#888" }}>No results found</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="table-count">Showing {filtered.length} of {links.length} links</p>
    </div>
  );
}
