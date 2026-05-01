from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class InteractionCreate(BaseModel):
    hcp_name: str
    specialty: Optional[str] = None
    interaction_type: Optional[str] = None
    product_discussed: Optional[str] = None
    notes: Optional[str] = None
    follow_up_date: Optional[str] = None

class InteractionResponse(BaseModel):
    id: int
    hcp_name: str
    specialty: Optional[str]
    interaction_type: Optional[str]
    product_discussed: Optional[str]
    notes: Optional[str]
    ai_summary: Optional[str]
    sentiment: Optional[str]
    follow_up_date: Optional[str]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
    extracted_data: Optional[dict] = None