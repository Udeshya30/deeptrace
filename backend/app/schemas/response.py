from pydantic import BaseModel
from typing import List, Dict, Optional

class Step(BaseModel):
    id: int
    type: str  # "call" | "return"
    function: str
    args: Dict
    stack: List[str]
    output: Optional[int] = None
    explanation: str

class SimulationResponse(BaseModel):
    algorithm: str
    input: Dict
    steps: List[Step]