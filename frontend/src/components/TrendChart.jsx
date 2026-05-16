import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

export default function TrendChart({ data }) {
  const chartData = data.map(d => ({
    name: `${d.site}-${d.rack}`,
    "Avg Loss (dB)": parseFloat(d.avg_loss.toFixed(2)),
    Links: d.count,
  }));

  return (
    <div className="panel">
      <h2>📊 Average Signal Loss by Site & Rack</h2>
      <p className="panel-sub">Threshold: 3.0 dB (OS2 standard)</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" tick={{ fontSize: 11 }} />
          <YAxis unit=" dB" />
          <Tooltip />
          <Legend verticalAlign="top" />
          <ReferenceLine y={3.0} stroke="#dc2626" strokeDasharray="4 4" label={{ value: "Threshold", fill: "#dc2626", fontSize: 11 }} />
          <Bar dataKey="Avg Loss (dB)" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
