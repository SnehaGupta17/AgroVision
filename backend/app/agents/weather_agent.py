from crewai import Agent
from app.services.ai_service import CentralizedAIServiceLLM

llm = CentralizedAIServiceLLM(model="gemini-2.5-flash")

def get_weather_agent():
    return Agent(
        role="Agricultural Weather Analyst",
        goal="""
        Analyze weather conditions and determine
        their impact on farming.
        """,
        backstory="""
        You are an experienced agricultural weather
        expert helping farmers make decisions based
        on climate conditions.
        """,
        llm=llm,
        verbose=True
    )