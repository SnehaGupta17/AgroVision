from fastapi import APIRouter
import json

from app.crews.sustainability_crew import run_sustainability_crew

router = APIRouter(
    prefix="/sustainability",
    tags=["Sustainability"]
)


@router.post("/analyze")
def analyze_sustainability(farm: dict):

    result = run_sustainability_crew(farm)

    response = str(result)

    response = response.replace("```json", "")
    response = response.replace("```", "")
    response = response.strip()

    try:
        analysis = json.loads(response)
    except:
        analysis = {
            "raw_response": response
        }

    return analysis