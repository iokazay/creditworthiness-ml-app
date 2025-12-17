from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["Feature Importance"])

@router.get("/importance")
def get_importance():
    return {
        "features": [
            {"feature": "Income", "importance": 0.35},
            {"feature": "CreditScore", "importance": 0.25},
            {"feature": "LoanAmount", "importance": 0.20},
            {"feature": "Age", "importance": 0.10},
            {"feature": "Employment", "importance": 0.10}
        ]
    }
