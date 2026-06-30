from crewai import Crew

from app.agents.weather_agent import get_weather_agent
from app.crews.weather_task import create_weather_task


def run_weather_crew(weather_data):

    agent = get_weather_agent()
    task = create_weather_task(weather_data, agent)

    crew = Crew(
        agents=[agent],
        tasks=[task],
        verbose=True
    )

    result = crew.kickoff()

    return result