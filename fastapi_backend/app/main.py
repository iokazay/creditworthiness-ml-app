from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.routes import predict, importance, auth
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Creditworthiness API with Auth")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 👈 или ["http://localhost:5173"] для безопасности
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="app/static"), name="static")

app.include_router(auth.router)
app.include_router(predict.router)
app.include_router(importance.router)

@app.get("/")
def root():
    return {"message": "Backend is running with Auth!"}

