import hashlib
import hmac
import secrets

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.farmer_profile import FarmerProfile
from app.models.user import User
from app.schemas.user_schema import UserCreate, UserLogin, UserResponse

router = APIRouter(prefix="/users", tags=["Users"])


def _hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    password_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        100000
    ).hex()
    return f"{salt}${password_hash}"


def _verify_password(password: str, stored_hash: str | None) -> bool:
    if not stored_hash or "$" not in stored_hash:
        return False

    salt, expected_hash = stored_hash.split("$", 1)
    password_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        100000
    ).hex()
    return hmac.compare_digest(password_hash, expected_hash)


def _serialize_user(user: User):
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "mobile_number": user.mobile_number
    }


def _sync_active_profile(db: Session, user: User):
    profile = db.query(FarmerProfile).order_by(FarmerProfile.created_at.asc()).first()

    if profile is None:
        profile = FarmerProfile(
            full_name=user.name,
            mobile_number=user.mobile_number or "",
            email=user.email,
            state="Pending",
            district="Pending",
            village="Pending",
            farm_size=0,
            soil_type="Pending",
            water_availability="Pending",
            preferred_crops="[]"
        )
        db.add(profile)
    else:
        profile.full_name = user.name
        profile.mobile_number = user.mobile_number or profile.mobile_number
        profile.email = user.email


@router.post("/", response_model=UserResponse)
def create_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    return register_user(user, db)


@router.post("/register", response_model=UserResponse)
def register_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    existing_user = (
        db.query(User)
        .filter((User.email == user.email) | (User.mobile_number == user.mobile_number))
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this email or mobile number already exists"
        )

    new_user = User(
        name=user.name,
        email=user.email,
        mobile_number=user.mobile_number,
        password_hash=_hash_password(user.password)
    )

    db.add(new_user)
    _sync_active_profile(db, new_user)
    db.commit()
    db.refresh(new_user)

    return _serialize_user(new_user)


@router.post("/login", response_model=UserResponse)
def login_user(
    credentials: UserLogin,
    db: Session = Depends(get_db)
):
    if not credentials.mobile_number and not credentials.email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Mobile number or email is required"
        )

    query = db.query(User)
    if credentials.mobile_number:
        user = query.filter(User.mobile_number == credentials.mobile_number).first()
    else:
        user = query.filter(User.email == credentials.email).first()

    if not user or not _verify_password(credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid login credentials"
        )

    _sync_active_profile(db, user)
    db.commit()

    return _serialize_user(user)


@router.get("/", response_model=list[UserResponse])
def get_users(
    db: Session = Depends(get_db)
):
    return [_serialize_user(user) for user in db.query(User).all()]
