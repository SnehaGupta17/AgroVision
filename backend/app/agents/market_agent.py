from crewai import Agent
from app.services.ai_service import CentralizedAIServiceLLM

llm = CentralizedAIServiceLLM(model="gemini-2.5-flash")

def get_market_agent():
    return Agent(
        role="Agricultural Market Analyst",

        goal="""
        Analyze mandi prices and identify
        the most profitable crops.
        """,

        backstory="""
        You are an agricultural economist who
        studies market trends, commodity prices,
        profitability and farmer income.
        """,

        llm=llm,
        verbose=True
    )