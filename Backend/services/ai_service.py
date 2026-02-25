import json
import re
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from transformers import BitsAndBytesConfig

# ==========================
# Model Setup (Qwen 7B 4-bit)
# ==========================

MODEL_NAME = "Qwen/Qwen2.5-7B-Instruct"

print("Loading ScamShield AI (Qwen 7B)...")

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_use_double_quant=True,
    bnb_4bit_quant_type="nf4"
)

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

model = AutoModelForCausalLM.from_pretrained(
    MODEL_NAME,
    quantization_config=bnb_config,
    device_map="auto"
)

model.eval()

print("AI model loaded successfully.")


# ==========================
# Guardrail Config
# ==========================

ALLOWED_TYPES = [
    "phishing",
    "loan_scam",
    "courier_scam",
    "kyc_scam",
    "virtual_arrest",
    "lottery_scam",
    "job_scam",
    "unknown"
]


SYSTEM_PROMPT = """
You are ScamShield AI.

Return ONLY valid JSON with these exact keys:
scam_type
risk_score
tactics_used
impersonation_detected
explanation
recommended_action

Rules:
- scam_type must be one of: phishing, loan_scam, courier_scam, kyc_scam,
  virtual_arrest, lottery_scam, job_scam, unknown
- risk_score must be an integer between 0 and 100.
- If the message is normal conversation:
    scam_type = "unknown"
    risk_score <= 20
    tactics_used = []
    recommended_action = "No action required."
Do not output anything outside JSON.
"""


# ==========================
# Core AI Function
# ==========================

def analyze_ai(message):

    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": message}
    ]

    prompt = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True
    )

    inputs = tokenizer(prompt, return_tensors="pt").to(model.device)

    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=250,
            do_sample=False,     # deterministic (like Colab)
            temperature=0.0
        )

    decoded = tokenizer.decode(outputs[0], skip_special_tokens=True)

    # ==========================
    # JSON Extraction
    # ==========================

    match = re.search(r"\{.*\}", decoded, re.DOTALL)

    if not match:
        return {
            "scam_type": "unknown",
            "risk_score": 0,
            "tactics_used": [],
            "impersonation_detected": False,
            "explanation": "Model output parsing failed.",
            "recommended_action": "No action required."
        }

    try:
        data = json.loads(match.group())
    except:
        return {
            "scam_type": "unknown",
            "risk_score": 0,
            "tactics_used": [],
            "impersonation_detected": False,
            "explanation": "Invalid JSON format from model.",
            "recommended_action": "No action required."
        }

    # ==========================
    # Hard Enforcement Layer
    # ==========================

    if data.get("scam_type") not in ALLOWED_TYPES:
        data["scam_type"] = "unknown"

    try:
        data["risk_score"] = int(data.get("risk_score", 0))
    except:
        data["risk_score"] = 0

    data["risk_score"] = max(0, min(100, data["risk_score"]))

    if data["scam_type"] == "unknown":
        data["risk_score"] = min(data["risk_score"], 20)
        data["tactics_used"] = []
        data["recommended_action"] = "No action required."

    return data
