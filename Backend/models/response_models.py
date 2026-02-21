from pydantic import BaseModel
from typing import List

class AnalyzeResponse(BaseModel):
    final_score: float
    scam_type: str
    psychological_tactics: List[str]
    red_flags: List[str]
    explanation: str
    suggested_action: str
