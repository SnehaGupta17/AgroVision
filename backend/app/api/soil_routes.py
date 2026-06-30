import json
import logging
import base64
import binascii

from fastapi import APIRouter, HTTPException

from app.crews.soil_crew import run_soil_crew
from app.schemas.soil_schema import (
    SoilAnalysisRequest,
    SoilCardAnalysisRequest,
    SoilCardExtractionRequest,
)
from app.services.ai_service import AIService

router = APIRouter(
    prefix="/soil",
    tags=["Soil"]
)


def _parse_soil_analysis(response_text: str):
    response_text = response_text.replace("```json", "")
    response_text = response_text.replace("```", "")
    response_text = response_text.strip()

    try:
        return json.loads(response_text)
    except Exception:
        return {
            "raw_response": response_text
        }


def _strip_data_url(image_base64: str):
    if "," in image_base64 and image_base64.lstrip().startswith("data:"):
        return image_base64.split(",", 1)[1]

    return image_base64


def _parse_soil_card_extraction(response_text: str):
    response_text = response_text.replace("```json", "")
    response_text = response_text.replace("```", "")
    response_text = response_text.strip()

    try:
        return json.loads(response_text)
    except Exception:
        return {
            "raw_response": response_text
        }


def _decode_soil_card_image(image_base64: str):
    try:
        return base64.b64decode(
            _strip_data_url(image_base64),
            validate=True
        )
    except (binascii.Error, ValueError) as error:
        raise HTTPException(
            status_code=400,
            detail="Invalid soil card image data."
        ) from error


def _extract_soil_card_values(image_base64: str, mime_type: str):
    image_bytes = _decode_soil_card_image(image_base64)

    prompt = """
You are extracting structured agricultural soil health card data from an image.

Read the soil health card or scorecard and return ONLY a raw JSON object.

Rules:
- Do NOT use markdown.
- Do NOT wrap the response in a code block.
- If a value is visible, return it as a number without units.
- If a value is missing or unclear, use null.
- Never fill example values, defaults, placeholders, or values from prior requests.
- If the image is not a soil test/card/report, return null for N, P, K and ph with low confidence.
- If there are multiple samples or fields, use the first data column unless one is visually selected.
- Do NOT extract temperature, humidity, rainfall, VESS score, earthworms, CO2 burst, magnesium or color/status labels into N, P, K or pH.
- Do NOT guess values from unrelated rows.
- Map common labels:
  - Nitrogen, N, available nitrogen -> N
  - PMN or potentially mineralizable nitrogen -> N, but only when there is no direct nitrogen row
  - Phosphorus, P, Ext. P, available phosphorus -> P
  - Potassium, K, potash -> K
  - pH -> ph
  - SOM, organic matter, organic carbon -> organic_matter
- Include soil_type only when it is visible in the card.
- For AHDB-style scorecards with Sample 1, Sample 2, etc., use Sample 1 by default.

Return this shape:
{
  "N": 48,
  "P": 35,
  "K": 193,
  "ph": 6.9,
  "organic_matter": 6.5,
  "soil_type": null,
  "source_label": "Sample 1",
  "confidence": 0.86,
  "notes": ["short note about any missing or uncertain values"]
}
"""

    try:
        response = AIService().generate_with_image(
            prompt=prompt,
            image_bytes=image_bytes,
            mime_type=mime_type.replace("image/jpg", "image/jpeg")
        )
    except Exception as error:
        logging.exception("Soil card extraction failed")
        raise HTTPException(
            status_code=503,
            detail="Unable to extract soil card information right now."
        ) from error

    parsed = _parse_soil_card_extraction(response)
    if not isinstance(parsed, dict):
        raise HTTPException(
            status_code=422,
            detail="Soil card extraction returned an unexpected response."
        )

    if "raw_response" in parsed and not any(field in parsed for field in ("N", "P", "K", "ph")):
        raise HTTPException(
            status_code=422,
            detail="Soil card extraction did not return valid structured values."
        )

    return parsed


def _require_extracted_soil_numbers(extraction: dict):
    missing_fields = []
    soil_data = {}

    for field in ("N", "P", "K", "ph"):
        value = extraction.get(field)
        if value is None or value == "":
            missing_fields.append(field)
            continue

        try:
            soil_data[field] = float(value)
        except (TypeError, ValueError):
            missing_fields.append(field)

    if missing_fields:
        raise HTTPException(
            status_code=422,
            detail={
                "message": "The image did not contain enough readable soil values for analysis.",
                "missing_fields": missing_fields,
                "extraction": extraction
            }
        )

    return soil_data


def _build_soil_analysis_fallback(soil_data: dict):
    ph = soil_data["ph"]
    n_value = soil_data["N"]
    p_value = soil_data["P"]
    k_value = soil_data["K"]

    ph_score = max(0, 100 - abs(ph - 6.8) * 18)
    nutrient_score = min(100, ((n_value / 80) + (p_value / 40) + (k_value / 80)) / 3 * 100)
    soil_health_score = round((ph_score * 0.45) + (nutrient_score * 0.55), 2)

    if ph < 5.5:
        ph_status = "Acidic"
    elif ph > 7.8:
        ph_status = "Alkaline"
    elif ph < 6.2:
        ph_status = "Slightly acidic"
    elif ph > 7.3:
        ph_status = "Slightly alkaline"
    else:
        ph_status = "Balanced"

    return {
        "agent": "soil",
        "soil_health_score": soil_health_score,
        "ph_status": ph_status,
        "fertilizer_indicators": {
            "Nitrogen": "Low" if n_value < 40 else "Optimal",
            "Phosphorus": "Low" if p_value < 30 else "Optimal",
            "Potassium": "Low" if k_value < 30 else "Optimal"
        },
        "recommended_crops": [],
        "recommendation": "Soil values were attached using rule-based fallback analysis because AI soil analysis was unavailable."
    }


@router.post("/analyze")
def analyze_soil(request: SoilAnalysisRequest):
    soil_data = request.model_dump()

    try:
        result = run_soil_crew(soil_data)
    except Exception as error:
        logging.exception("Soil AI analysis failed")
        fallback = _build_soil_analysis_fallback(soil_data)
        fallback["warning"] = "AI soil analysis failed, so a rule-based soil summary was used."
        return fallback

    return _parse_soil_analysis(str(result))


@router.post("/extract-card")
def extract_soil_card(request: SoilCardExtractionRequest):
    return _extract_soil_card_values(request.image_base64, request.mime_type)


@router.post("/analyze-card")
def analyze_soil_card(request: SoilCardAnalysisRequest):
    extraction = _extract_soil_card_values(request.image_base64, request.mime_type)
    soil_data = _require_extracted_soil_numbers(extraction)
    soil_data.update({
        "temperature": request.temperature,
        "humidity": request.humidity,
        "rainfall": request.rainfall,
    })

    try:
        result = run_soil_crew(soil_data)
        analysis = _parse_soil_analysis(str(result))
    except Exception as error:
        logging.exception("Soil AI analysis failed after card extraction")
        analysis = _build_soil_analysis_fallback(soil_data)
        analysis["warning"] = "AI soil analysis failed after image extraction, so a rule-based soil summary was used."

    return {
        "values": soil_data,
        "extracted": extraction,
        "analysis": analysis,
        "agent": "soil"
    }
