from crewai import Crew

from app.agents.sustainability_agent import get_sustainability_agent
from app.crews.sustainability_task import create_sustainability_task


def run_sustainability_crew(farm):

    agent = get_sustainability_agent()
    task = create_sustainability_task(farm, agent)

    crew = Crew(
        agents=[agent],
        tasks=[task],
        verbose=True
    )

    return crew.kickoff()