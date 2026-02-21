import json
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline

# === Model Setup ===
MODEL_NAME = "gpt2-medium"
device = 0 if torch.cuda.is_available() else -1

print("Loading ScamShield AI model...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)

generator = pipeline(
    "text-generation",
    model=model,
    tokenizer=tokenizer,
    device=device
)

print("AI model loaded successfully.")

# === Prompt Template ===
FEW_SHOT_PROMPT = """
You are a cybersecurity assistant. Analyze the input message and respond ONLY in JSON with keys:
- scam_type (phishing, lottery, spoofing, unknown)
- score (0-100, risk likelihood)
- psychological_tactics (list of tactics: urgency, authority, fear, greed)
- explanation (short reasoning)
- suggested_action (what user should do)

Example:
Message: "Congratulations! You won a free iPhone! Claim now!"
Output:
{
  "scam_type": "lottery",
  "score": 85,
  "psychological_tactics": ["urgency", "greed"],
  "explanation": "Promises free prize to lure user.",
  "suggested_action": "Do not click any links or provide personal info."
}
"""

# === Robust JSON extraction ===
def extract_json_from_text(text: str):
    stack = []
    start = None

    for i, c in enumerate(text):
        if c == '{':
            if start is None:
                start = i
            stack.append('{')
        elif c == '}' and stack:
            stack.pop()
            if not stack:
                try:
                    return json.loads(text[start:i+1])
                except:
                    return None
    return None


# === Core AI Function ===
def analyze_ai(message: str):
    prompt = FEW_SHOT_PROMPT + f'\nMessage: "{message}"\nOutput:'

    try:
        output = generator(
            prompt,
            max_new_tokens=150,
            do_sample=True,
            temperature=0.7
        )[0]["generated_text"]

        data = extract_json_from_text(output)

        if not data:
            raise ValueError("No valid JSON found")

        return data

    except Exception as e:
        print("LLM error:", e)
        return {
            "scam_type": "unknown",
            "score": 50,
            "psychological_tactics": [],
            "explanation": "AI Service failed to analyze the message.",
            "suggested_action": "Exercise caution and avoid sharing personal information."
        }
