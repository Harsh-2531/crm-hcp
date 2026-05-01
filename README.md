# AI-First CRM HCP Module

A pharmaceutical CRM system for field representatives to log interactions with Healthcare Professionals (HCPs) using a structured form or AI-powered chat interface.

## Tech Stack

- **Frontend**: React 19, Redux Toolkit, Axios
- **Backend**: Python, FastAPI
- **AI Agent**: LangGraph with 5 tools
- **LLM**: Groq API (gemma2-9b-it)
- **Database**: PostgreSQL
- **Font**: Google Inter

## Features

- Log HCP interactions via structured form or conversational AI chat
- LangGraph agent with 5 tools: Log Interaction, Edit Interaction, Search HCP Profile, Schedule Follow-up, Analyze Sentiment
- Full REST API with Swagger docs
- Redux state management
- PostgreSQL database with SQLAlchemy ORM

## Project Structure
crm-hcp/
├── frontend/          # React + Redux UI
│   └── src/
│       ├── components/
│       │   ├── LogInteractionScreen.jsx
│       │   ├── LogForm.jsx
│       │   ├── ChatInterface.jsx
│       │   └── InteractionList.jsx
│       └── store/
│           ├── store.js
│           └── interactionSlice.js
└── backend/           # FastAPI + LangGraph
├── main.py
├── models.py
├── schemas.py
├── database.py
├── routers/
│   └── interactions.py
└── agent/
├── tools.py
└── graph.py

## Setup & Run

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL
- Groq API key (free at console.groq.com)

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install fastapi uvicorn sqlalchemy psycopg2-binary langgraph langchain-groq langchain-core python-dotenv pydantic alembic
```

Create `backend/.env`:
```env
GROQ_API_KEY=your_groq_api_key_here
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/crm_hcp
```

```bash
uvicorn main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

App: http://localhost:3000

## LangGraph Agent Tools

| Tool | Description |
|------|-------------|
| `log_interaction` | Captures interaction data using LLM for summarization and entity extraction |
| `edit_interaction` | Modifies existing logged interaction data by ID |
| `search_hcp_profile` | Fetches HCP history and preferences from the database |
| `schedule_followup` | Creates follow-up tasks and reminders |
| `analyze_sentiment` | LLM-based sentiment analysis and compliance checking |