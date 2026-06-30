from app.database.database import engine, Base

from app.models.user import User
from app.models.farm import Farm
from app.models.analysis import Analysis
from app.models.recommendation import Recommendation

Base.metadata.create_all(bind=engine)

print("Tables Created Successfully")