from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# Application (tenant) model
class TenantApplicationCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    # Consent & language
    consent: bool
    preferred_language: str  # 'en' or 'de'

    # Personal info
    full_name: str
    email: EmailStr
    phone: str
    age_range: Optional[str] = ""
    gender: Optional[str] = ""
    nationality: Optional[str] = ""
    visa_status: Optional[str] = ""
    years_in_berlin: Optional[str] = ""
    years_in_germany: Optional[str] = ""
    marital_status: Optional[str] = ""

    # Household
    total_occupants: Optional[str] = ""
    num_adults: Optional[str] = ""
    num_children: Optional[str] = ""
    children_ages: Optional[str] = ""
    relationship_to_you: Optional[str] = ""
    smokers: Optional[str] = ""
    pets: Optional[str] = ""
    members_on_contract: Optional[str] = ""

    # Income & employment
    monthly_net_income: Optional[str] = ""
    unemployment_or_wbs: Optional[str] = ""
    occupation: Optional[str] = ""
    employer: Optional[str] = ""
    employment_duration: Optional[str] = ""

    # Current housing & move
    current_address: Optional[str] = ""
    time_at_current_address: Optional[str] = ""
    reason_for_moving: Optional[str] = ""
    preferred_move_in_date: Optional[str] = ""
    desired_lease_length: Optional[str] = ""
    names_on_contract: Optional[str] = ""
    prior_evictions: Optional[str] = ""

    # Supporting documents (text description only)
    supporting_documents_note: Optional[str] = ""


class TenantApplication(TenantApplicationCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


@api_router.get("/")
async def root():
    return {"message": "Spandau Apartment Listing API"}


@api_router.post("/applications", response_model=TenantApplication)
async def create_application(payload: TenantApplicationCreate):
    if not payload.consent:
        raise HTTPException(status_code=400, detail="Consent is required")
    obj = TenantApplication(**payload.model_dump())
    doc = obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.applications.insert_one(doc)
    return obj


@api_router.get("/applications", response_model=List[TenantApplication])
async def list_applications():
    items = await db.applications.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    for it in items:
        if isinstance(it.get('timestamp'), str):
            try:
                it['timestamp'] = datetime.fromisoformat(it['timestamp'])
            except Exception:
                it['timestamp'] = datetime.now(timezone.utc)
    return items


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
