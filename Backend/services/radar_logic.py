# services/radar_logic.py

from typing import List, Optional
from datetime import datetime
import sqlite3
import json

import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "scamshield.db")



# --- Database setup ---
def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("""
    CREATE TABLE IF NOT EXISTS scam_reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        message_text TEXT NOT NULL,
        scam_type TEXT NOT NULL,
        risk_score INTEGER NOT NULL,
        psychological_tactics TEXT,
        district TEXT NOT NULL,
        timestamp TEXT DEFAULT CURRENT_TIMESTAMP
    )
    """)
    conn.commit()
    conn.close()


# Initialize DB once when module loads
init_db()


# --- Core Logic Functions ---

def add_scam_report(report):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()

    c.execute(
        """INSERT INTO scam_reports 
        (message_text, scam_type, risk_score, psychological_tactics, district) 
        VALUES (?, ?, ?, ?, ?)""",
        (
            report.message_text,
            report.scam_type,
            report.risk_score,
            json.dumps(report.psychological_tactics),
            report.district
        )
    )

    conn.commit()
    report_id = c.lastrowid
    conn.close()

    return {"status": "success", "report_id": report_id}


def get_aggregated_data(
    scam_type: Optional[str] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None
):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()

    query = """
    SELECT district, scam_type, COUNT(*), AVG(risk_score)
    FROM scam_reports
    WHERE 1=1
    """
    params = []

    if scam_type:
        query += " AND scam_type=?"
        params.append(scam_type)

    if start_date:
        query += " AND DATE(timestamp) >= DATE(?)"
        params.append(start_date)

    if end_date:
        query += " AND DATE(timestamp) <= DATE(?)"
        params.append(end_date)

    query += " GROUP BY district, scam_type"

    c.execute(query, params)
    rows = c.fetchall()
    conn.close()

    district_data = {}

    for district, stype, count, avg_score in rows:
        if district not in district_data:
            district_data[district] = {
                "district": district,
                "total_reports": 0,
                "average_risk_score": 0,
                "scam_type_counts": {},
                "flags": []
            }

        district_data[district]["total_reports"] += count
        district_data[district]["scam_type_counts"][stype] = count
        district_data[district]["average_risk_score"] += avg_score * count

    for d in district_data.values():
        d["average_risk_score"] = round(
            d["average_risk_score"] / d["total_reports"], 2
        )

        if d["total_reports"] >= 5:
            d["flags"].append("High volume of reports")

        if d["average_risk_score"] >= 75:
            d["flags"].append("High risk average score")

    return {"districts": list(district_data.values())}
