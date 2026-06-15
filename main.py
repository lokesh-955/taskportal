from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI(
    title="Task Workflow API Gateway",
    description="FastAPI Gateway connected with Spring Boot Backend and PostgreSQL",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_URL = "http://localhost:8081/tasks"

# Task Model
class Task(BaseModel):
    title: str
    status: str

# GET ALL TASKS
@app.get("/tasks")
def get_tasks():
    response = requests.get(SPRING_URL)
    return response.json()

# ADD TASK
@app.post("/tasks")
def add_task(task: Task):
    response = requests.post(SPRING_URL, json=task.dict())
    return response.json()

# UPDATE TASK
@app.put("/tasks/{id}")
def update_task(id: int, task: Task):
    response = requests.put(
        f"{SPRING_URL}/{id}",
        json=task.dict()
    )
    return response.json()

# DELETE TASK
@app.delete("/tasks/{id}")
def delete_task(id: int):
    requests.delete(f"{SPRING_URL}/{id}")
    return {"message": "Task Deleted Successfully"}