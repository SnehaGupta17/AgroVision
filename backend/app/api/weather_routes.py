import logging
import json

from fastapi import APIRouter, HTTPException, Query

from app.schemas.weather_schema import WeatherRequest
from app.services.geocoding_service import get_coordinates
from app.services.weather_service import get_weather
from app.services.llm_resilience_service import (
    build_quota_exceeded_message,
    build_weather_analysis_fallback,
    is_quota_exceeded_error,
)
from app.crews.weather_crew import run_weather_crew

router = APIRouter(
    prefix="/weather",
    tags=["Weather"]
)


def _parse_weather_analysis(response_text: str):
    response_text = response_text.replace("```json", "")
    response_text = response_text.replace("```", "")
    response_text = response_text.strip()

    try:
        return json.loads(response_text)
    except Exception:
        return {
            "raw_response": response_text
        }


def _analyze_weather_by_location(
    district: str,
    state: str
):
    coords = get_coordinates(district, state)

    if not coords:
        return {
            "error": "Location not found"
        }

    weather_data = get_weather(
        latitude=coords["latitude"],
        longitude=coords["longitude"]
    )

    warning = None

    try:
        result = run_weather_crew(weather_data)
        weather_analysis = _parse_weather_analysis(str(result))
    except Exception as error:
        logging.exception("Weather AI analysis failed")

        if is_quota_exceeded_error(error):
            weather_analysis = build_weather_analysis_fallback(weather_data)
            warning = build_quota_exceeded_message(
                error,
                "Weather AI analysis"
            )
        else:
            raise HTTPException(
                status_code=503,
                detail="Unable to analyze weather right now."
            ) from error

    response = {
        "location": {
            "district": district,
            "state": state,
            "latitude": coords["latitude"],
            "longitude": coords["longitude"]
        },
        "weather_data": weather_data,
        "analysis": weather_analysis
    }

    if warning:
        response["warning"] = warning

    return response


@router.get("/analyze")
def analyze_weather_get(
    district: str = Query(default="Ludhiana"),
    state: str = Query(default="Punjab")
):
    return _analyze_weather_by_location(district, state)


@router.post("/analyze")
def analyze_weather(request: WeatherRequest):
    return _analyze_weather_by_location(
        district=request.district,
        state=request.state
    )
