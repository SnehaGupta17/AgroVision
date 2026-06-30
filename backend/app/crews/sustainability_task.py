from crewai import Task


def create_sustainability_task(farm, agent):

    return Task(
        description=f"""
Analyze this farm.

Farm Size: {farm['farm_size']} acres
Soil Type: {farm['soil_type']}
Water Availability: {farm['water_availability']}

Evaluate:

1. Sustainability Score (0-100)
2. Soil Suitability
3. Water Risk
4. Farming Recommendation

Return ONLY JSON.
""",

        expected_output="""
{
  "agent":"sustainability",
  "sustainability_score":88,
  "soil_suitability":"High",
  "water_risk":"Low",
  "recommendation":"Suitable for sustainable cultivation."
}
""",

        agent=agent
    )