from crewai import Task


def create_recommendation_task(
        weather,
        market,
        sustainability,
        farm,
        agent):

    return Task(

        description=f"""
You have four expert analyses.

Weather Analysis:
{weather}

Market Analysis:
{market}

Sustainability Analysis:
{sustainability}

Farmer Details:
{farm}

Your job:

1. Recommend TOP 3 crops.
2. Give confidence score.
3. Explain why.
4. Mention possible risks.
5. Give practical farmer advice.
6. Mention expected profitability.

Return ONLY JSON.
""",

        expected_output="""
{
    "recommended_crops":[
        {
            "rank":1,
            "crop":"Soybean",
            "confidence":95,
            "expected_profitability":"High"
        },
        {
            "rank":2,
            "crop":"Maize",
            "confidence":90,
            "expected_profitability":"Medium"
        },
        {
            "rank":3,
            "crop":"Groundnut",
            "confidence":86,
            "expected_profitability":"Medium"
        }
    ],

    "reason":[
        "Weather is suitable",
        "Good market demand",
        "Healthy soil"
    ],

    "risks":[
        "Heavy rainfall may reduce yield."
    ],

    "farmer_advice":[
        "Use certified seeds.",
        "Monitor humidity.",
        "Maintain proper irrigation."
    ]
}
""",

        agent=agent
    )