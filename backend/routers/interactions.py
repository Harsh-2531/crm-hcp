from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Interaction
from schemas import InteractionCreate, InteractionResponse, ChatRequest, ChatResponse
from agent.graph import run_agent
import json

router = APIRouter(prefix="/interactions", tags=["interactions"])

@router.post("/log", response_model=InteractionResponse)
def log_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    interaction = Interaction(
        hcp_name=data.hcp_name,
        specialty=data.specialty,
        interaction_type=data.interaction_type,
        product_discussed=data.product_discussed,
        notes=data.notes,
        follow_up_date=data.follow_up_date,
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction

@router.get("/", response_model=List[InteractionResponse])
def get_interactions(db: Session = Depends(get_db)):
    return db.query(Interaction).order_by(Interaction.created_at.desc()).all()

@router.put("/{interaction_id}", response_model=InteractionResponse)
def edit_interaction(interaction_id: int, data: InteractionCreate, db: Session = Depends(get_db)):
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    for field, value in data.dict(exclude_unset=True).items():
        setattr(interaction, field, value)
    db.commit()
    db.refresh(interaction)
    return interaction

@router.delete("/{interaction_id}")
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(interaction)
    db.commit()
    return {"status": "deleted"}

@router.post("/chat", response_model=ChatResponse)
def chat_with_agent(request: ChatRequest, db: Session = Depends(get_db)):
    reply = run_agent(request.message)
    return ChatResponse(reply=reply)