from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class AgentLog(BaseModel):
    timestamp: datetime
    agent_id: str
    message: str
    level: str = "info"  # info / warn / error / success


class Agent(BaseModel):
    id: str
    name: str
    title: str
    role: str
    status: str  # working / thinking / scanning / idle / stopped / error
    current_task: Optional[str] = None
    tools: list[str] = []
    actions: list[str] = []
    reports_to: str = "janie"
    avatar_color: str = "#00ff88"
    last_active: Optional[datetime] = None
    task_progress: Optional[int] = None
