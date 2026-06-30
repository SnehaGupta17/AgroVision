import re


def is_quota_exceeded_error(error: Exception) -> bool:
    error_message = str(error).lower()

    return (
        "resource_exhausted" in error_message
        or "quota exceeded" in error_message
        or "rate limit" in error_message
        or "429" in error_message
    )


def extract_retry_delay_seconds(error: Exception):
    match = re.search(
        r"retry in ([0-9]+(?:\.[0-9]+)?)s",
        str(error),
        re.IGNORECASE
    )

    if not match:
        return None

    return max(1, round(float(match.group(1))))


def build_quota_exceeded_message(
    error: Exception,
    action_label: str
) -> str:
    retry_delay = extract_retry_delay_seconds(error)

    if retry_delay is not None:
        return (
            f"{action_label} is temporarily unavailable because the Gemini API "
            f"quota is exhausted. Please try again in about {retry_delay} seconds."
        )

    return (
        f"{action_label} is temporarily unavailable because the Gemini API quota "
        f"is exhausted. Please try again later."
    )


def build_weather_analysis_fallback(weather_data: dict):
    temperature = float(weather_data.get("temperature", 0))
    humidity = float(weather_data.get("humidity", 0))
    wind_speed = float(weather_data.get("wind_speed", 0))

    weather_score = 88

    if temperature >= 38 or temperature <= 10:
        weather_score -= 28
    elif temperature >= 34 or temperature <= 15:
        weather_score -= 18
    elif temperature >= 30 or temperature <= 18:
        weather_score -= 8

    if humidity >= 85 or humidity <= 20:
        weather_score -= 18
    elif humidity >= 75 or humidity <= 30:
        weather_score -= 10

    if wind_speed >= 25:
        weather_score -= 15
    elif wind_speed >= 15:
        weather_score -= 7

    weather_score = max(35, min(95, round(weather_score)))

    if weather_score >= 75:
        risk_level = "Low"
    elif weather_score >= 55:
        risk_level = "Medium"
    else:
        risk_level = "High"

    if temperature >= 32 and humidity < 50:
        suitable_crops = ["Millet", "Sorghum", "Cotton"]
    elif humidity >= 75:
        suitable_crops = ["Paddy", "Sugarcane", "Jute"]
    elif temperature <= 20:
        suitable_crops = ["Wheat", "Mustard", "Pea"]
    else:
        suitable_crops = ["Maize", "Soybean", "Groundnut"]

    return {
        "agent": "weather_fallback",
        "weather_score": weather_score,
        "risk_level": risk_level,
        "suitable_crops": suitable_crops,
        "note": (
            "Generated using deterministic fallback rules because the Gemini API "
            "quota is currently unavailable."
        )
    }
