from fastapi import APIRouter
import random

router = APIRouter(prefix="/api", tags=["Prediction"])

@router.post("/predict")
def predict(data: dict):
    # Пример простой логики вместо ML
    income = float(data.get("income", 0))
    loan = float(data.get("loan_amount", 0))
    credit_score = float(data.get("credit_score", 0))
    employment = float(data.get("employment_years", 0))
    age = float(data.get("age", 0))

    # Простейшая "модель"
    score = (income / (loan + 1)) * 0.4 + (credit_score / 850) * 0.4 + (employment / 10) * 0.2
    score = min(max(score, 0), 1)

    return {
        "probability": round(score, 3),
        "approved": score >= 0.5
    }
