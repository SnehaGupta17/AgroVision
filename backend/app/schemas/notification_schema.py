from datetime import datetime

from pydantic import BaseModel


class NotificationResponse(BaseModel):
    id: str
    category: str
    title: str
    description: str
    priority: str
    is_read: bool
    created_at: datetime
