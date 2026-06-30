from crewai import Crew

from app.agents.recommendation_agent import get_recommendation_agent
from app.crews.recommendation_task import create_recommendation_task


def run_recommendation_crew(
        weather,
        market,
        sustainability,
        farm):

    agent = get_recommendation_agent()
    task = create_recommendation_task(
        weather,
        market,
        sustainability,
        farm,
        agent
    )

    crew = Crew(
        agents=[agent],
        tasks=[task],
        verbose=True
    )

    return crew.kickoff()