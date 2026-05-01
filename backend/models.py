from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(200), nullable=False)
    specialty = Column(String(100))
    interaction_type = Column(String(100))
    product_discussed = Column(String(200))
    notes = Column(Text)
    ai_summary = Column(Text)
    sentiment = Column(String(50))
    follow_up_date = Column(String(50))
    created_at = Column(DateTime(timezone=True), server_default=func.now())