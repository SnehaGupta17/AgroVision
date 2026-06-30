from crewai import Agent
from app.services.ai_service import CentralizedAIServiceLLM

llm = CentralizedAIServiceLLM(model="gemini-2.5-flash")

def get_sustainability_agent():
    return Agent(
        role="Agricultural Sustainability Expert",

        goal="""
        Evaluate whether a farm is sustainable for cultivation based on
        soil type, farm size and water availability.
        """,

        backstory="""
        You are an agricultural sustainability expert specializing in
        soil health, irrigation efficiency and sustainable farming practices.
        """,

        llm=llm,
        verbose=True
    )