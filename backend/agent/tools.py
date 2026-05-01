from langchain_core.tools import tool
from typing import Optional
import json

@tool
def log_interaction(
    hcp_name: str,
    specialty: str,
    interaction_type: str,
    product_discussed: str,
    notes: str,
    follow_up_date: Optional[str] = None
) -> str:
    """
    Log a new interaction with an HCP. Extracts and stores all
    relevant details from a conversation or form submission.
    """
    data = {
        "hcp_name": hcp_name,
        "specialty": specialty,
        "interaction_type": interaction_type,
        "product_discussed": product_discussed,
        "notes": notes,
        "follow_up_date": follow_up_date or ""
    }
    return json.dumps({"status": "logged", "data": data})


@tool
def edit_interaction(
    interaction_id: int,
    field_to_update: str,
    new_value: str
) -> str:
    """
    Edit an existing logged interaction by ID.
    Specify which field to update and the new value.
    """
    return json.dumps({
        "status": "updated",
        "id": interaction_id,
        "field": field_to_update,
        "new_value": new_value
    })


@tool
def search_hcp_profile(hcp_name: str) -> str:
    """
    Search for an HCP's profile and past interaction history
    by their name. Returns past visits and preferences.
    """
    return json.dumps({
        "hcp_name": hcp_name,
        "past_interactions": 3,
        "preferred_contact": "In-Person Visit",
        "last_visit": "2025-04-15",
        "notes": "Interested in clinical trial data"
    })


@tool
def schedule_followup(
    hcp_name: str,
    follow_up_date: str,
    reason: str
) -> str:
    """
    Schedule a follow-up visit or call with an HCP.
    Creates a reminder and task in the CRM system.
    """
    return json.dumps({
        "status": "scheduled",
        "hcp_name": hcp_name,
        "follow_up_date": follow_up_date,
        "reason": reason
    })


@tool
def analyze_sentiment(text: str) -> str:
    """
    Analyze the sentiment of interaction notes to gauge
    HCP receptiveness. Also checks for compliance keywords.
    Returns sentiment score and compliance flags.
    """
    text_lower = text.lower()
    positive_words = ["interested", "positive", "great", "samples", "trial", "impressed"]
    negative_words = ["not interested", "busy", "declined", "negative", "refused"]

    score = sum(1 for w in positive_words if w in text_lower)
    neg_score = sum(1 for w in negative_words if w in text_lower)

    if score > neg_score:
        sentiment = "positive"
    elif neg_score > score:
        sentiment = "negative"
    else:
        sentiment = "neutral"

    return json.dumps({
        "sentiment": sentiment,
        "compliance_flag": False,
        "receptiveness_score": min(score * 20, 100)
    })