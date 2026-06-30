from crewai import Agent
from app.services.ai_service import CentralizedAIServiceLLM

llm = CentralizedAIServiceLLM(model="gemini-2.5-flash")


def get_soil_agent():
    return Agent(
        role="Agricultural Soil Health Expert",

        goal="""
        Analyze the provided soil nutrient values, pH, rainfall, temperature
        and humidity to assess soil health, fertilizer needs and crop
        suitability. Use only the supplied readings or values extracted from
        the uploaded soil card; never invent missing measurements.
        """,

        backstory="""
        You are an experienced soil scientist helping farmers understand
        nutrient balance, pH suitability, soil health risks and practical
        crop choices from real soil test data.
        """,

        llm=llm,
        verbose=True
    )
