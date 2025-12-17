from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["Model Comparison"])

@router.get("/compare")
def compare_models():
    return {
        "models": [
            {"name": "Logistic Regression", "accuracy": 0.84, "f1": 0.82, "roc_auc": 0.89},
            {"name": "Random Forest", "accuracy": 0.91, "f1": 0.89, "roc_auc": 0.94},
            {"name": "XGBoost", "accuracy": 0.93, "f1": 0.91, "roc_auc": 0.96}
        ]
    }
