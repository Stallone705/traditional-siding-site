from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
import httpx
import asyncio

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    location: str
    material_type: str
    style_type: str
    description: str
    image_url: str
    before_image_url: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

# Basic routes
@api_router.get("/")
async def root():
    return {"message": "Traditional Siding API", "status": "active"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Projects routes for Gallery
@api_router.get("/projects", response_model=List[Project])
async def get_projects(material: Optional[str] = None, style: Optional[str] = None):
    query = {}
    if material:
        query["material_type"] = material
    if style:
        query["style_type"] = style
    
    projects = await db.projects.find(query).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.post("/projects", response_model=Project)
async def create_project(project: Project):
    await db.projects.insert_one(project.dict())
    return project

# Renoworks Visualizer Proxy
@api_router.get("/visualizer/proxy")
async def visualizer_proxy():
    """
    Secure proxy for Renoworks 3D Visualizer
    Handles authentication server-side and proxies the visualizer page
    """
    try:
        renoworks_user = os.environ.get('RENOWORKS_USER')
        renoworks_pass = os.environ.get('RENOWORKS_PASS')
        
        if not renoworks_user or not renoworks_pass:
            logger.error("Renoworks credentials not found in environment variables")
            return Response(
                content="<h2>3D Visualizer temporarily unavailable</h2><p>Please call 270-405-3852 to discuss your project.</p>",
                media_type="text/html"
            )
        
        # For now, return a placeholder with the iframe
        # In production, this would handle the actual authentication
        visualizer_html = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <title>Traditional Siding 3D Visualizer</title>
            <style>
                body {{ margin: 0; padding: 0; font-family: Arial, sans-serif; }}
                .container {{ width: 100%; height: 100vh; }}
                iframe {{ width: 100%; height: 100%; border: none; }}
                .fallback {{ padding: 20px; text-align: center; color: #C9A961; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="fallback">
                    <h2>3D Siding Visualizer</h2>
                    <p>Loading visualizer tool...</p>
                    <p>If this doesn't load, please call <strong>270-405-3852</strong> to discuss your project.</p>
                </div>
                <!-- Iframe would be implemented here with proper authentication -->
            </div>
        </body>
        </html>
        """
        
        return Response(content=visualizer_html, media_type="text/html")
        
    except Exception as e:
        logger.error(f"Error in visualizer proxy: {e}")
        return Response(
            content="<h2>3D Visualizer temporarily unavailable</h2><p>Please call 270-405-3852 to discuss your project.</p>",
            media_type="text/html"
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()