from crewai import Crew

from app.agents.market_agent import get_market_agent
from app.crews.market_task import create_market_task


def run_market_crew(records):

    agent = get_market_agent()
    task = create_market_task(records, agent)

    crew = Crew(
        agents=[agent],
        tasks=[task],
        verbose=True
    )

    return crew.kickoff()