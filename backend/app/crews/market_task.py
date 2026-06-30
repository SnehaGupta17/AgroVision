from crewai import Task


def create_market_task(records, agent):

    return Task(
        description=f"""
        Analyze the following mandi market data:

        {records}

        Determine:

        1. Best performing crop
        2. Market profitability
        3. Market score (0-100)
        4. Farmer recommendation

        Return ONLY JSON.
        """,

        expected_output="""
Return ONLY a raw JSON object.

{
  "agent": "market",
  "market_score": 90,
  "best_crop": "Garlic",
  "modal_price": 11255,
  "recommendation": "Highly Profitable"
}
""",

        agent=agent
    )