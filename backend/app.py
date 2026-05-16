"""
Fiber Link Health Monitor - Flask Backend
Parses OTDR test data, stores in SQLite, exposes REST API for the React dashboard.
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import csv
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

DB_PATH = "data/fiber_monitor.db"
CSV_PATH = "data/otdr_results.csv"
PASS_THRESHOLD = 3.0  # dB - industry standard for OS2 fiber


# ─── Database Setup ────────────────────────────────────────────────────────────

def init_db():
    os.makedirs("data", exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("""
        CREATE TABLE IF NOT EXISTS fiber_links (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            test_id TEXT UNIQUE,
            site TEXT,
            rack TEXT,
            port TEXT,
            fiber_type TEXT,
            length_m REAL,
            loss_db REAL,
            reflectance_db REAL,
            status TEXT,
            technician TEXT,
            test_date TEXT,
            instrument TEXT,
            threshold_db REAL
        )
    """)
    conn.commit()
    conn.close()


def ingest_csv(path):
    """Parse FastReporter 3 CSV export and load into SQLite."""
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    inserted = 0
    skipped = 0

    with open(path, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            try:
                c.execute("""
                    INSERT OR IGNORE INTO fiber_links
                    (test_id, site, rack, port, fiber_type, length_m, loss_db,
                     reflectance_db, status, technician, test_date, instrument, threshold_db)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    row["test_id"], row["site"], row["rack"], row["port"],
                    row["fiber_type"], float(row["length_m"]), float(row["loss_db"]),
                    float(row["reflectance_db"]), row["status"], row["technician"],
                    row["test_date"], row["instrument"], float(row["threshold_db"])
                ))
                inserted += 1
            except sqlite3.IntegrityError:
                skipped += 1

    conn.commit()
    conn.close()
    return inserted, skipped


# ─── API Routes ────────────────────────────────────────────────────────────────

@app.route("/api/summary", methods=["GET"])
def summary():
    """Overall pass/fail/warn counts across all sites."""
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT status, COUNT(*) FROM fiber_links GROUP BY status")
    rows = c.fetchall()
    conn.close()
    result = {"PASS": 0, "WARN": 0, "FAIL": 0, "total": 0}
    for status, count in rows:
        result[status] = count
        result["total"] += count
    return jsonify(result)


@app.route("/api/links", methods=["GET"])
def get_links():
    """All fiber links with optional site filter."""
    site = request.args.get("site")
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    if site:
        c.execute("SELECT * FROM fiber_links WHERE site = ? ORDER BY test_date DESC", (site,))
    else:
        c.execute("SELECT * FROM fiber_links ORDER BY test_date DESC")
    cols = [d[0] for d in c.description]
    rows = [dict(zip(cols, row)) for row in c.fetchall()]
    conn.close()
    return jsonify(rows)


@app.route("/api/alerts", methods=["GET"])
def get_alerts():
    """Return all FAIL and WARN links as alerts."""
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("""
        SELECT test_id, site, rack, port, loss_db, status, test_date
        FROM fiber_links
        WHERE status IN ('FAIL', 'WARN')
        ORDER BY status ASC, loss_db DESC
    """)
    cols = [d[0] for d in c.description]
    rows = [dict(zip(cols, row)) for row in c.fetchall()]
    conn.close()
    return jsonify(rows)


@app.route("/api/sites", methods=["GET"])
def get_sites():
    """List all unique sites."""
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT DISTINCT site FROM fiber_links ORDER BY site")
    sites = [row[0] for row in c.fetchall()]
    conn.close()
    return jsonify(sites)


@app.route("/api/trends", methods=["GET"])
def get_trends():
    """Average loss per site for trend chart."""
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("""
        SELECT site, rack, AVG(loss_db) as avg_loss, COUNT(*) as count
        FROM fiber_links
        GROUP BY site, rack
        ORDER BY site, rack
    """)
    cols = [d[0] for d in c.description]
    rows = [dict(zip(cols, row)) for row in c.fetchall()]
    conn.close()
    return jsonify(rows)


@app.route("/api/ingest", methods=["POST"])
def ingest():
    """Trigger CSV ingestion manually."""
    if not os.path.exists(CSV_PATH):
        return jsonify({"error": "CSV file not found. Run generate_dummy_data.py first."}), 404
    inserted, skipped = ingest_csv(CSV_PATH)
    return jsonify({"inserted": inserted, "skipped": skipped})


# ─── Startup ───────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    init_db()
    if os.path.exists(CSV_PATH):
        inserted, skipped = ingest_csv(CSV_PATH)
        print(f"Loaded {inserted} records ({skipped} skipped as duplicates)")
    else:
        print("No CSV found. Run: python scripts/generate_dummy_data.py")
    app.run(debug=True, port=5000)
