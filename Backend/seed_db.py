import sqlite3
import os
from datetime import datetime, timedelta
import random
import json

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "scamshield.db")

districts = [
    "Trivandrum",
    "Kollam",
    "Pathanamthitta",
    "Alappuzha",
    "Kottayam",
    "Ernakulam",
    "Thrissur",
    "Palakkad",
    "Malappuram",
    "Kozhikode",
    "Kannur",
    "Kasargod"
]

scam_types = [
    "phishing",
    "upi_fraud",
    "loan_scam",
    "job_scam",
    "investment_scam",
    "lottery_scam",
    "otp_fraud",
    "courier_scam"
]

psychological_patterns = [
    ["urgency", "fear"],
    ["authority"],
    ["greed"],
    ["trust_building"],
    ["scarcity", "pressure"],
    ["impersonation"],
    ["reward_promise"]
]

sample_messages = [
    "Your bank account will be blocked. Click immediately.",
    "You won 25 lakh lottery prize!",
    "Pay processing fee to receive job offer.",
    "Update your KYC or account will be suspended.",
    "Investment guaranteed 200% return.",
    "Courier delivery pending. Pay customs charge.",
    "Share OTP to complete refund.",
    "Low interest instant loan approved."
]

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

# Generate 60 random entries
for _ in range(60):
    district = random.choice(districts)
    scam_type = random.choice(scam_types)
    tactics = random.choice(psychological_patterns)
    message = random.choice(sample_messages)

    risk_score = random.randint(40, 98)

    random_days = random.randint(0, 30)
    timestamp = (datetime.now() - timedelta(days=random_days)).isoformat()

    cursor.execute("""
        INSERT INTO scam_reports
        (message_text, scam_type, risk_score, psychological_tactics, district, timestamp)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        message,
        scam_type,
        risk_score,
        json.dumps(tactics),
        district,
        timestamp
    ))

conn.commit()
conn.close()

print("60 realistic scam reports inserted successfully.")
