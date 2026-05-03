from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str

class CheckoutRequest(BaseModel):
    total: float
