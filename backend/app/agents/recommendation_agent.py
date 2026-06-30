from crewai import Agent
from app.services.ai_service import CentralizedAIServiceLLM

llm = CentralizedAIServiceLLM(model="gemini-2.5-flash")

def get_recommendation_agent():
    return Agent(
        role="AI Crop Recommendation Expert",

        goal="""
        Recommend the top 3 most suitable crops by analyzing weather,
        market trends, soil conditions, water availability, and farm size.
        """,

        backstory="""
        You are India's most experienced agricultural consultant.
        You combine weather conditions, market intelligence,
        sustainability factors and farm characteristics to recommend
        the most profitable and sustainable crops for farmers.
        """,

        llm=llm,
        verbose=True
    )