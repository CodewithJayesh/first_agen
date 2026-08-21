from typing import Optional
from pydantic import BaseModel, Field, EmailStr

class ContactRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    category: Optional[str] = 'general'
    budget: Optional[str] = 'not-specified'
    message: Optional[str] = None

class ConsultRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    serviceInterest: Optional[str] = 'Full-Stack React Engineering'
    notes: Optional[str] = ''

class NewsletterRequest(BaseModel):
    email: Optional[str] = None
