"""
Generates realistic dummy OTDR test data mimicking FastReporter 3 CSV exports.
Run this script to populate sample data for development/demo purposes.
"""

import csv
import random
import os
from datetime import datetime, timedelta

SITES = ["DAL01", "CHI02", "SEA03", "ATL04", "NYC05"]
RACKS = ["A01", "A02", "B01", "B02", "C01", "C02"]
FIBER_TYPES = ["OS2"]
STATUSES = ["PASS", "PASS", "PASS", "PASS", "WARN", "FAIL"]  # weighted

def generate_loss(status):
    if status == "PASS":
        return round(random.uniform(0.1, 2.5), 2)
    elif status == "WARN":
        return round(random.uniform(2.5, 3.5), 2)
    else:
        return round(random.uniform(3.5, 6.0), 2)

def generate_length():
    return round(random.uniform(10.0, 500.0), 1)

def generate_reflectance():
    return round(random.uniform(-55.0, -40.0), 1)

def generate_records(n=100):
    records = []
    base_date = datetime.now() - timedelta(days=30)

    for i in range(n):
        site = random.choice(SITES)
        rack = random.choice(RACKS)
        port = random.randint(1, 48)
        status = random.choice(STATUSES)
        loss = generate_loss(status)
        test_date = base_date + timedelta(days=random.randint(0, 30))

        records.append({
            "test_id": f"TEST-{str(i+1).zfill(4)}",
            "site": site,
            "rack": rack,
            "port": f"PORT-{str(port).zfill(2)}",
            "fiber_type": "OS2",
            "length_m": generate_length(),
            "loss_db": loss,
            "reflectance_db": generate_reflectance(),
            "status": status,
            "technician": "A.Inturi",
            "test_date": test_date.strftime("%Y-%m-%d %H:%M:%S"),
            "instrument": "FIP-500",
            "threshold_db": 3.0
        })
    return records

def save_csv(records, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=records[0].keys())
        writer.writeheader()
        writer.writerows(records)
    print(f"Generated {len(records)} records → {path}")

if __name__ == "__main__":
    records = generate_records(120)
    save_csv(records, "data/otdr_results.csv")
