from crewai import Crew

from app.agents.soil import get_soil_agent
from app.crews.soil_task import create_soil_task


def run_soil_crew(soil_data):
    agent = get_soil_agent()
    task = create_soil_task(soil_data, agent)

    crew = Crew(
        agents=[agent],
        tasks=[task],
        verbose=True
    )

    return crew.kickoff()
