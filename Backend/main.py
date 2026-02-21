from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from services.ai_service import analyze_ai
from services.radar_logic import add_scam_report, get_aggregated_data

app = FastAPI(title="ScamShield Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Schemas ----------

class AnalysisRequest(BaseModel):
    message: str


class ScamReport(BaseModel):
    message_text: str
    scam_type: str
    risk_score: int
    psychological_tactics: List[str] = []
    district: str


# ---------- AI Route ----------

@app.post("/api/analyze")
async def analyze_endpoint(request: AnalysisRequest):
    return analyze_ai(request.message)


# ---------- Radar Routes ----------

@app.post("/api/scam_reports")
def create_scam_report(report: ScamReport):
    return add_scam_report(report)


@app.get("/api/scam_reports/aggregate")
def aggregate_reports(
    scam_type: Optional[str] = Query(None),
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None)
):
    return get_aggregated_data(scam_type, start_date, end_date)
