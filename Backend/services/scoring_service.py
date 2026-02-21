from utils.constants import URGENCY_KEYWORDS, FINANCIAL_KEYWORDS, LINK_KEYWORDS, AUTHORITY_KEYWORDS, FEAR_KEYWORDS, GREED_KEYWORDS

def rule_score(message: str):
    score = 0
    tactics = []
    red_flags = []

    msg_lower = message.lower()

    # Check each category
    categories = [
        (URGENCY_KEYWORDS, "Urgency"),
        (FINANCIAL_KEYWORDS, "Financial Pressure"),
        (LINK_KEYWORDS, "Link Manipulation"),
        (AUTHORITY_KEYWORDS, "Authority"),
        (FEAR_KEYWORDS, "Fear"),
        (GREED_KEYWORDS, "Greed"),
    ]

    for keywords, tactic_name in categories:
        for word in keywords:
            if word in msg_lower:
                score += 15
                tactics.append(tactic_name)
                red_flags.append(f"Contains keyword: '{word}'")

    score = min(score, 100)
    return score, list(set(tactics)), list(set(red_flags))
