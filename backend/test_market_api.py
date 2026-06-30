from app.services.market_service import get_market_data

data = get_market_data(limit=5)

print("\nTotal Records:", len(data["records"]))

print("\nFirst Record:")
print(data["records"][0])