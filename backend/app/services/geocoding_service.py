import requests


def get_coordinates(district, state):

    query = f"{district}, {state}, India"

    response = requests.get(
        "https://nominatim.openstreetmap.org/search",
        params={
            "q": query,
            "format": "json",
            "limit": 1
        },
        headers={
            "User-Agent": "AgroVision"
        }
    )

    data = response.json()

    if not data:
        return None

    return {
        "latitude": float(data[0]["lat"]),
        "longitude": float(data[0]["lon"])
    }