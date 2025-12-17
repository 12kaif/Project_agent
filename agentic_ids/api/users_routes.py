from fastapi import APIRouter
from database import get_database

router = APIRouter(prefix="/api/users", tags=["Users"])
db = get_database()

@router.get("/")
def get_users():
    return db.get_all_users()
