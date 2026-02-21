from services.ai_service import analyze_ai

# Test messages
messages = [
    "Your bank account will be blocked unless you click this link now!",
    "You have won a free iPhone! Claim your prize immediately!",
    "Please verify your account by entering your password."
]

for msg in messages:
    print(f"\nTesting message: {msg}")
    result = analyze_ai(msg)
    if result:
        print("AI Response:", result)
    else:
        print("AI failed or returned None.")
