import { useState, useEffect } from "react";
import Summary from "./components/Summary";
import LinkTable from "./components/LinkTable";
import AlertPanel from "./components/AlertPanel";
import TrendChart from "./components/TrendChart";
import "./App.css";

const API = "http://localhost:5000/api";

export default function App() {
  const [summary, setSummary] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [trends, setTrends] = useState([]);
  const [links, setLinks] = useState([]);
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/summary`).then(r => r.json()),
      fetch(`${API}/alerts`).then(r => r.json()),
      fetch(`${API}/trends`).then(r => r.json()),
      fetch(`${API}/sites`).then(r => r.json()),
      fetch(`${API}/links`).then(r => r.json()),
    ]).then(([sum, alrt, trnd, sts, lnks]) => {
      setSummary(sum);
      setAlerts(alrt);
      setTrends(trnd);
      setSites(["ALL", ...sts]);
      setLinks(lnks);
      setLoading(false);
    });
  }, []);

  const handleSiteChange = (site) => {
    setSelectedSite(site);
    const url = site === "ALL" ? `${API}/links` : `${API}/links?site=${site}`;
    fetch(url).then(r => r.json()).then(setLinks);
  };

  if (loading) return (
    <div className="loading">
      <div className="spinner" />
      <p>Loading fiber link data...</p>
    </div>
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1>🔗 Fiber Link Health Monitor</h1>
            <p>OTDR Analytics Dashboard — Powered by FastReporter 3 Data</p>
          </div>
          <div className="site-filter">
            <label>Filter by Site:</label>
            <select value={selectedSite} onChange={e => handleSiteChange(e.target.value)}>
              {sites.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </header>

      <main className="main">
        <Summary data={summary} />
        <div className="grid-2">
          <TrendChart data={trends} />
          <AlertPanel alerts={alerts} />
        </div>
        <LinkTable links={links} />
      </main>

      <footer className="footer">
        Built by <a href="https://github.com/Akhilinturi" target="_blank" rel="noreferrer">Akhil Inturi</a> — Fiber Infrastructure Engineer
      </footer>
    </div>
  );
}
