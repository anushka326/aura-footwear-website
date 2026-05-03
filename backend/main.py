from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import asyncio
import os
from models import ChatRequest, CheckoutRequest

app = FastAPI(title="Aura Luxury Footwear API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Database
PRODUCTS = [
    {
        "id": 1,
        "name": "The Obsidian Oxford",
        "price": 850,
        "description": "Hand-stitched in Milan, featuring pitch-black Italian leather with a subtle metallic gold accent.",
        "image": "/images/obsidian_oxford.png"
    },
    {
        "id": 2,
        "name": "Aura Silk Loafer",
        "price": 720,
        "description": "Minimalist cream silk and soft calfskin, designed for effortless elegance.",
        "image": "/images/aura_loafer.png"
    },
    {
        "id": 3,
        "name": "Gold-Tipped Brogue",
        "price": 950,
        "description": "A classic silhouette elevated with bespoke metallic gold toe detailing.",
        "image": "/images/gold_brogue.png"
    },
    {
        "id": 4,
        "name": "The Eclipse Boot",
        "price": 1200,
        "description": "A sleek, ankle-high Chelsea boot in midnight black leather.",
        "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop"
    },
    {
        "id": 5,
        "name": "Cream Canvas Sneaker",
        "price": 550,
        "description": "Luxury redefined. A soft cream canvas upper with an exaggerated rubber sole.",
        "image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600&auto=format&fit=crop"
    }
]

@app.get("/api/v1/products")
async def get_products():
    return {"products": PRODUCTS}

@app.post("/api/v1/checkout")
async def process_checkout(request: CheckoutRequest):
    # Simulate a 2-second processing delay
    await asyncio.sleep(2)
    return {
        "status": "success",
        "message": "Thank You for Joining the World of Aura",
        "order_total": request.total
    }

@app.post("/api/v1/concierge")
async def aura_concierge(request: ChatRequest):
    message = request.message.lower()
    
    # Dummy AI Logic with keyword matching
    if "size" in message:
        response = "Our artisans craft each pair meticulously. We recommend selecting your true size, or allowing us to arrange a bespoke fitting."
    elif "material" in message or "leather" in message:
        response = "Aura footwear is exclusively crafted from the finest full-grain Italian calfskin and premium silk, ensuring an unparalleled feel."
    elif "shipping" in message or "delivery" in message:
        response = "Complimentary white-glove delivery is provided for all Aura acquisitions, typically arriving within 2-3 business days."
    elif "price" in message or "cost" in message:
        response = "Our collection begins at $550, reflecting the exquisite craftsmanship and exclusivity of the Aura brand."
    else:
        response = "A splendid choice, sir. How may I further assist you in curating your wardrobe today?"
        
    return {"response": response}

dist_dir = os.path.join(os.path.dirname(__file__), "dist")
if not os.path.exists(dist_dir):
    dist_dir = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")

if os.path.exists(dist_dir):
    # Mount static assets
    assets_dir = os.path.join(dist_dir, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")
        
    images_dir = os.path.join(dist_dir, "images")
    if os.path.exists(images_dir):
        app.mount("/images", StaticFiles(directory=images_dir), name="images")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        path = os.path.join(dist_dir, full_path)
        if os.path.isfile(path):
            return FileResponse(path)
        return FileResponse(os.path.join(dist_dir, "index.html"))
