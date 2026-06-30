import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.schemas.recommendation_schema import RecommendationRequest

from app.database.dependencies import get_db

from app.services.geocoding_service import get_coordinates
from app.services.weather_service import get_weather
from app.services.market_service import get_fallback_data
from app.services.market_db_service import get_market_data_from_database
from app.services.llm_resilience_service import (
    build_quota_exceeded_message,
    is_quota_exceeded_error,
)
from app.services.recommendation_history_service import save_recommendation_history

from app.crews.weather_crew import run_weather_crew
from app.crews.market_crew import run_market_crew
from app.crews.sustainability_crew import run_sustainability_crew
from app.crews.recommendation_crew import run_recommendation_crew

router = APIRouter(
    prefix="/recommendation",
    tags=["Crop Recommendation"]
)


def _parse_recommendation_response(raw_response: str):
    cleaned_response = raw_response.replace("```json", "")
    cleaned_response = cleaned_response.replace("```", "")
    cleaned_response = cleaned_response.strip()

    try:
        parsed_response = json.loads(cleaned_response)
    except json.JSONDecodeError:
        parsed_response = {
            "raw_response": cleaned_response
        }

    if not isinstance(parsed_response, dict):
        parsed_response = {
            "result": parsed_response
        }

    return parsed_response


@router.post("/generate")
def generate_recommendation(
    request: RecommendationRequest,
    db: Session = Depends(get_db)
):

    # STEP 1 : Get coordinates from district & state
    coords = get_coordinates(
        district=request.district,
        state=request.state
    )

    # STEP 2 : Fetch weather
    weather_data = get_weather(
        latitude=coords["latitude"],
        longitude=coords["longitude"]
    )

    # STEP 3 : Get market data
    market_data = get_market_data_from_database(db)

    if market_data:
        print("Using market data from PostgreSQL")
    else:
        print("Database empty. Using fallback market data")
        market_data = get_fallback_data()

    # STEP 4 : Farmer details
    farm_data = {
        "farm_size": request.farm_size,
        "soil_type": request.soil_type,
        "water_availability": request.water_availability
    }

    if request.soil_card_data:
        farm_data["soil_card_data"] = request.soil_card_data

    # STEP 5 : Run AI Agents
    try:
        weather_result = run_weather_crew(weather_data)

        market_result = run_market_crew(market_data)

        sustainability_result = run_sustainability_crew(farm_data)

        # STEP 6 : Final Recommendation Agent
        recommendation_result = run_recommendation_crew(
            weather=str(weather_result),
            market=str(market_result),
            sustainability=str(sustainability_result),
            farm=farm_data
        )
    except Exception as error:
        if is_quota_exceeded_error(error):
            raise HTTPException(
                status_code=503,
                detail=build_quota_exceeded_message(
                    error,
                    "Crop recommendation AI"
                )
            ) from error

        raise HTTPException(
            status_code=503,
            detail="Unable to generate crop recommendation right now."
        ) from error

    # STEP 7 : Parse JSON Response
    final_result = _parse_recommendation_response(
        str(recommendation_result)
    )

    # STEP 8 : Save recommendation history
    save_recommendation_history(
        db=db,
        request_data=request,
        recommendation_data=final_result
    )

    return final_result
