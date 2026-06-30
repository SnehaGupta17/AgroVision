import requests
import os

from dotenv import load_dotenv
from pathlib import Path

env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(env_path)

API_KEY = os.getenv("DATA_GOV_API_KEY")

RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070"


def get_fallback_data():
    return [
        {
            "state": "Maharashtra",
            "district": "Nagpur",
            "market": "Nagpur APMC",
            "commodity": "Soybean",
            "arrival_date": "22/06/2026",
            "min_price": 5000.0,
            "max_price": 6200.0,
            "modal_price": 5820.0
        },
        {
            "state": "Punjab",
            "district": "Amritsar",
            "market": "Amritsar APMC",
            "commodity": "Wheat",
            "arrival_date": "22/06/2026",
            "min_price": 2400.0,
            "max_price": 2800.0,
            "modal_price": 2680.0
        },
        {
            "state": "Madhya Pradesh",
            "district": "Indore",
            "market": "Indore APMC",
            "commodity": "Maize",
            "arrival_date": "22/06/2026",
            "min_price": 2000.0,
            "max_price": 2500.0,
            "modal_price": 2310.0
        },
        {
            "state": "Gujarat",
            "district": "Rajkot",
            "market": "Rajkot APMC",
            "commodity": "Cotton",
            "arrival_date": "22/06/2026",
            "min_price": 6800.0,
            "max_price": 7600.0,
            "modal_price": 7240.0
        },
        {
            "state": "Rajasthan",
            "district": "Kota",
            "market": "Kota APMC",
            "commodity": "Garlic",
            "arrival_date": "22/06/2026",
            "min_price": 9000.0,
            "max_price": 13000.0,
            "modal_price": 11255.0
        },
        {
            "state": "Karnataka",
            "district": "Mysore",
            "market": "Mysore APMC",
            "commodity": "Paddy",
            "arrival_date": "22/06/2026",
            "min_price": 2100.0,
            "max_price": 2600.0,
            "modal_price": 2400.0
        },
        {
            "state": "Uttar Pradesh",
            "district": "Hapur",
            "market": "Hapur APMC",
            "commodity": "Potato",
            "arrival_date": "22/06/2026",
            "min_price": 1200.0,
            "max_price": 1800.0,
            "modal_price": 1500.0
        },
        {
            "state": "Tamil Nadu",
            "district": "Salem",
            "market": "Salem APMC",
            "commodity": "Onion",
            "arrival_date": "22/06/2026",
            "min_price": 1800.0,
            "max_price": 2500.0,
            "modal_price": 2200.0
        },
        {
            "state": "Maharashtra",
            "district": "Pune",
            "market": "Pune APMC",
            "commodity": "Tomato",
            "arrival_date": "22/06/2026",
            "min_price": 2000.0,
            "max_price": 3500.0,
            "modal_price": 2800.0
        },
        {
            "state": "Andhra Pradesh",
            "district": "Guntur",
            "market": "Guntur APMC",
            "commodity": "Red Chilli",
            "arrival_date": "22/06/2026",
            "min_price": 15000.0,
            "max_price": 22000.0,
            "modal_price": 18500.0
        }
    ]


def get_market_data(limit=100):

    try:

        url = (
            f"https://api.data.gov.in/resource/{RESOURCE_ID}"
            f"?api-key={API_KEY}"
            f"&format=json"
            f"&limit={limit}"
        )

        response = requests.get(
            url,
            timeout=20
        )

        if response.status_code != 200:
            print("API Error:", response.status_code)
            return []

        data = response.json()

        return data.get("records", [])

    except Exception as e:

        print("Market API Error:", e)

        return []