from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    mobile_number: str
    password: str


class UserLogin(BaseModel):
    mobile_number: str | None = None
    email: EmailStr | None = None
    password: str


class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    mobile_number: str | None = None
