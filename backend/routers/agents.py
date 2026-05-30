from fastapi import APIRouter, HTTPException
from backend.services.mock_data import get_agents, get_agent_by_id, get_console_logs, AGENTS

router = APIRouter(prefix="/api/agents", tags=["agents"])


@router.get("")
def list_agents():
    return get_agents()


@router.get("/logs")
def console_logs():
    return get_console_logs()


@router.get("/{agent_id}")
def get_agent(agent_id: str):
    agent = get_agent_by_id(agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    return agent


@router.post("/{agent_id}/action/{action}")
def trigger_action(agent_id: str, action: str):
    agent = get_agent_by_id(agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    if action not in agent.actions:
        raise HTTPException(status_code=400, detail=f"Action '{action}' not available for {agent.name}")
    # Mock: toggle status
    idx = next(i for i, a in enumerate(AGENTS) if a.id == agent_id)
    if action in ("start_v2", "resume_v2"):
        AGENTS[idx].status = "working"
        AGENTS[idx].current_task = "Running UT-Bot v2 strategy..."
    elif action in ("stop_v2", "halt_v2"):
        AGENTS[idx].status = "stopped"
        AGENTS[idx].current_task = "halt.flag active"
    return {"ok": True, "agent": agent_id, "action": action, "new_status": AGENTS[idx].status}
