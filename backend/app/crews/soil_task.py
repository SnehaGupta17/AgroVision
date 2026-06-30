from crewai import Task


def create_soil_task(soil_data, agent):
    return Task(
        description=f"""
        Analyze this soil and climate data:

        Nitrogen (N): {soil_data['N']}
        Phosphorus (P): {soil_data['P']}
        Potassium (K): {soil_data['K']}
        Temperature: {soil_data['temperature']}
        Humidity: {soil_data['humidity']}
        Soil pH: {soil_data['ph']}
        Rainfall: {soil_data['rainfall']}

        These values came from user input or a soil card extraction step.
        Do not replace them with sample, default, or assumed values.

        Determine:
        1. Soil health score from 0-100
        2. pH status
        3. NPK fertilizer indicators
        4. Top 3 suitable crops with confidence values
        5. Practical farmer recommendation

        Return ONLY JSON.
        """,

        expected_output="""
Return ONLY a raw JSON object.

Rules:
- Do NOT use markdown
- Do NOT use ```json
- Do NOT use code blocks
- Do NOT add explanations
- Do NOT add text before or after JSON

Example:

{
  "agent": "soil",
  "soil_health_score": 82,
  "ph_status": "Slightly acidic",
  "fertilizer_indicators": {
    "Nitrogen": "Low",
    "Phosphorus": "Optimal",
    "Potassium": "Optimal"
  },
  "recommended_crops": [
    {"crop": "Rice", "confidence": 0.88},
    {"crop": "Maize", "confidence": 0.76},
    {"crop": "Cotton", "confidence": 0.64}
  ],
  "recommendation": "Improve nitrogen before sowing and monitor pH."
}
""",

        agent=agent
    )
