from crewai import Task

def create_weather_task(weather_data, agent):

    return Task(
        description=f"""
        Analyze this weather data:

        Temperature: {weather_data['temperature']}
        Humidity: {weather_data['humidity']}
        Wind Speed: {weather_data['wind_speed']}

        Generate:
        - weather_score (0-100)
        - risk_level (Low/Medium/High)
        - suitable_crops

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
  "agent": "weather",
  "weather_score": 85,
  "risk_level": "Low",
  "suitable_crops": ["Wheat", "Maize"]
}
""",

        agent=agent
    )