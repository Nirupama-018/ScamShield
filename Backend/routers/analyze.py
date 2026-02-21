from fastapi import APIRouter
from models.request_models import MessageRequest
from models.response_models import AnalyzeResponse
from services.ai_service import analyze_ai
from services.scoring_service import rule_score

router = APIRouter()

@router.post("/analyze", response_model=AnalyzeResponse)
def analyze_message(data: MessageRequest):
    message = data.message

    # AI analysis
    ai_score, scam_type, explanation, ai_tactics = analyze_ai(message)

    # Rule-based scoring
    rule_score_val, rule_tactics, red_flags = rule_score(message)

    # Combine tactics
    tactics = list(set(ai_tactics + rule_tactics))

    # Weighted final score
    final_score = min(ai_score * 0.6 + rule_score_val * 0.4, 100)

    return AnalyzeResponse(
        final_score=final_score,
        scam_type=scam_type,
        psychological_tactics=tactics,
        red_flags=red_flags,
        explanation=explanation,
        suggested_action="Do not click suspicious links or share personal info."
    )
