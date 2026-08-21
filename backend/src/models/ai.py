from typing import Optional
from pydantic import BaseModel

class AskRequest(BaseModel):
    query: Optional[str] = None
    context: Optional[str] = 'general'
