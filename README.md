# 🔗 Fiber Link Health Monitor & OTDR Analytics Dashboard

A full-stack monitoring tool that ingests OTDR fiber test data exported from FastReporter 3, automates pass/fail classification, and visualizes fiber link health across hyperscale data center deployments.

Built from real-world experience deploying fiber infrastructure across national Meta data center sites.

---

## 🖥️ Dashboard Preview

| Feature | Description |
|---|---|
| Summary Cards | Total links, pass/fail/warn counts, pass rate |
| Signal Loss Chart | Average dB loss per site and rack vs threshold |
| Alert Panel | All failing and warning links flagged in real time |
| Link Table | Searchable table of all fiber links with full test data |
| Site Filter | Filter all views by deployment site |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python 3, Flask, SQLite |
| Frontend | React 18, Recharts, Vite |
| Data Source | FastReporter 3 CSV exports (OTDR test results) |
| Testing Standard | OS2 single-mode fiber — 3.0 dB threshold |

---

## 📁 Project Structure

```
fiber-monitor/
├── backend/
│   ├── app.py              # Flask API — ingestion, analysis, endpoints
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main dashboard
│   │   ├── App.css         # Styling
│   │   └── components/
│   │       ├── Summary.jsx     # KPI cards
│   │       ├── TrendChart.jsx  # Signal loss bar chart
│   │       ├── AlertPanel.jsx  # Failing/warning links
│   │       └── LinkTable.jsx   # Searchable full link table
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── scripts/
│   └── generate_dummy_data.py  # Generates realistic OTDR test data
├── data/                        # CSV exports + SQLite DB (auto-created)
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Akhilinturi/fiber-monitor.git
cd fiber-monitor
```

### 2. Backend setup

```bash
cd backend
pip install -r requirements.txt
```

### 3. Generate sample OTDR data

```bash
cd ..
python scripts/generate_dummy_data.py
```

This generates `data/otdr_results.csv` — a realistic dataset mimicking FastReporter 3 exports with 120 fiber link test records across 5 sites.

### 4. Run the backend

```bash
cd backend
python app.py
```

Backend runs at **http://localhost:5000**

### 5. Frontend setup

```bash
cd ../frontend
npm install
npm run start
```

Frontend runs at **http://localhost:3000**

---

## 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/summary` | GET | Pass/fail/warn counts + total |
| `/api/links` | GET | All fiber links (optional `?site=DAL01`) |
| `/api/alerts` | GET | All FAIL and WARN links |
| `/api/trends` | GET | Average loss per site/rack |
| `/api/sites` | GET | List of all unique sites |
| `/api/ingest` | POST | Trigger CSV ingestion manually |

---

## 📊 Data Schema

FastReporter 3 CSV export fields:

| Field | Type | Description |
|---|---|---|
| test_id | string | Unique test identifier |
| site | string | Data center site code (e.g. DAL01) |
| rack | string | Rack identifier |
| port | string | Switch port |
| fiber_type | string | OS2 (single-mode) |
| loss_db | float | Measured insertion loss |
| reflectance_db | float | Optical return loss |
| status | string | PASS / WARN / FAIL |
| threshold_db | float | Pass/fail threshold (3.0 dB) |
| instrument | string | FIP-500 |
| test_date | datetime | Timestamp of test |

---

## 🌐 Real-World Context

This project is directly inspired by OTDR validation workflows used in hyperscale data center deployments:

- **OTDR** (Optical Time Domain Reflectometer) measures signal loss across fiber links
- **FIP-500** is the fiber inspection probe used to scope fiber end-faces before testing
- **FastReporter 3** is the industry-standard software for generating OTDR test reports
- **OS2** is single-mode fiber used for long-distance links in data centers
- **3.0 dB** is the standard insertion loss threshold for OS2 pass/fail classification

---

## 👤 Author

**Akhil Inturi** — Field Network Engineer | Fiber Infrastructure & DC Deployments

- GitHub: [@Akhilinturi](https://github.com/Akhilinturi)
- LinkedIn: [akhil-inturi](https://linkedin.com/in/akhil-inturi-b5ba2619a)
