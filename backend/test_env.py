from dotenv import load_dotenv
import os

load_dotenv()

print("DATA_GOV_API_KEY =", os.getenv("DATA_GOV_API_KEY"))
print("GEMINI_API_KEY =", os.getenv("GEMINI_API_KEY"))