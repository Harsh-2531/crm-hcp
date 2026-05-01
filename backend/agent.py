from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq

llm = ChatGroq(model="gemma2-9b-it", temperature=0)

# Define 5 tools:
# 1. log_interaction    — captures + summarizes via LLM
# 2. edit_interaction   — modifies existing logged data
# 3. search_hcp_profile — fetches HCP history from DB
# 4. schedule_followup  — creates a follow-up task
# 5. analyze_sentiment  — LLM-based sentiment + compliance check

graph = StateGraph(AgentState)
graph.add_node("agent", agent_node)
graph.add_node("tools", tool_node)
graph.set_entry_point("agent")
# ... add conditional edges
app = graph.compile()