import os
import sys
from dotenv import load_dotenv

# Ensure we are loading variables
load_dotenv()

# Add backend directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.crews.weather_crew import run_weather_crew

weather_data = {
    "temperature": 25.0,
    "humidity": 60,
    "wind_speed": 10.0
}

print("Running crew...")
try:
    result = run_weather_crew(weather_data)
    print("Result:")
    print(result)
except Exception as e:
    print("Error occurred:", e)
    import traceback
    traceback.print_exc()
