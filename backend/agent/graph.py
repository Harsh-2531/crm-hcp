import os
import json
from typing import TypedDict, Annotated
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from agent.tools import (
    log_interaction, edit_interaction,
    search_hcp_profile, schedule_followup, analyze_sentiment
)

load_dotenv()

# LLM setup
llm = ChatGroq(
    model="gemma2-9b-it",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY")
)

# All 5 tools
tools = [log_interaction, edit_interaction, search_hcp_profile, schedule_followup, analyze_sentiment]
llm_with_tools = llm.bind_tools(tools)

# Agent state
class AgentState(TypedDict):
    messages: Annotated[list, lambda x, y: x + y]

SYSTEM_PROMPT = """You are an AI assistant for a pharmaceutical CRM system helping field 
representatives log interactions with Healthcare Professionals (HCPs).

When a user describes an interaction, you should:
1. Extract key details: HCP name, specialty, interaction type, product discussed, notes
2. Use the log_interaction tool to save it
3. Use analyze_sentiment to gauge HCP receptiveness
4. Suggest a follow-up if appropriate

Always be professional and concise. If details are missing, make reasonable assumptions 
or ask one clarifying question."""

def agent_node(state: AgentState):
    messages = [SystemMessage(content=SYSTEM_PROMPT)] + state["messages"]
    response = llm_with_tools.invoke(messages)
    return {"messages": [response]}

def should_continue(state: AgentState):
    last = state["messages"][-1]
    if hasattr(last, "tool_calls") and last.tool_calls:
        return "tools"
    return END

# Build graph
tool_node = ToolNode(tools)

graph = StateGraph(AgentState)
graph.add_node("agent", agent_node)
graph.add_node("tools", tool_node)
graph.set_entry_point("agent")
graph.add_conditional_edges("agent", should_continue, {"tools": "tools", END: END})
graph.add_edge("tools", "agent")

app = graph.compile()


def run_agent(user_message: str) -> str:
    """Run the LangGraph agent with a user message."""
    result = app.invoke({
        "messages": [HumanMessage(content=user_message)]
    })
    final = result["messages"][-1]
    if hasattr(final, "content"):
        return final.content
    return str(final)