from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import interactions
import models

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="CRM HCP API", version="1.0.0")

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interactions.router)

@app.get("/")
def root():
    return {"message": "CRM HCP API is running"}

@app.get("/health")
def health():
    return {"status": "ok"}