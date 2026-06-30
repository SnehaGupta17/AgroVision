from sqlalchemy import Column, String, DateTime
from app.database.database import Base
import uuid
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    name = Column(String, nullable=False)

    mobile_number = Column(
        String,
        unique=True,
        nullable=True
    )

    email = Column(
        String,
        unique=True,
        nullable=False
    )

    password_hash = Column(String, nullable=True)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )
