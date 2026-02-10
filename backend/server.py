import os
import logging
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import List
from contextlib import asynccontextmanager

import uvicorn  # Necessary to run without the CLI command
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict
from starlette.middleware.cors import CORSMiddleware

# 1. Setup paths and environment
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# 2. Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# 3. Lifespan Event Handler (Fixes the DeprecationWarning)
@asynccontextmanager
async def lifespan(app: FastAPI):
    # STARTUP
    mongo_url = os.getenv('MONGO_URL', 'mongodb://localhost:27017')
    db_name = os.getenv('DB_NAME', 'tictactoe_db')
    
    app.mongodb_client = AsyncIOMotorClient(mongo_url)
    app.db = app.mongodb_client[db_name]
    logger.info(f"Connected to MongoDB: {db_name}")
    
    yield  # App runs here
    
    # SHUTDOWN
    app.mongodb_client.close()
    logger.info("MongoDB connection closed")

# 4. Initialize FastAPI
app = FastAPI(lifespan=lifespan)

# --- Routes ---
api_router = APIRouter(prefix="/api")

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(client_name=input.client_name)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await app.db.status_checks.insert_one(doc)
    return status_obj

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# 5. THE ENTRY POINT: This allows you to run `python server.py`
if __name__ == "__main__":
    uvicorn.run(
        "server:app", 
        host="127.0.0.1", 
        port=8000, 
        reload=True  # Enables auto-restart on code changes
    )