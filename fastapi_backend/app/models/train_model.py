import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
import joblib
import os

# ----- 1️⃣ Генерируем простые тренировочные данные -----
np.random.seed(42)
n = 1000
data = pd.DataFrame({
    "age": np.random.randint(18, 70, size=n),
    "income": np.random.randint(1000, 10000, size=n),
    "loan_amount": np.random.randint(500, 15000, size=n),
    "credit_score": np.random.randint(300, 850, size=n),
})

# Целевая переменная (1 — одобрен, 0 — отказ)
data["approved"] = (
    (data["income"] / data["loan_amount"]) * 0.6
    + (data["credit_score"] / 850) * 0.4
    + np.random.normal(0, 0.1, size=n)  # добавляем случайный шум
) > 0.5
data["approved"] = data["approved"].astype(int)

# ----- 2️⃣ Делим данные -----
X = data[["age", "income", "loan_amount", "credit_score"]]
y = data["approved"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# ----- 3️⃣ Обучаем модель -----
model = LogisticRegression()
model.fit(X_train, y_train)

# ----- 4️⃣ Проверяем качество -----
pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, pred))
print("F1-score:", f1_score(y_test, pred))

# ----- 5️⃣ Сохраняем модель -----
os.makedirs("app/models", exist_ok=True)
joblib.dump(model, "app/models/model.joblib")
print("✅ Model saved successfully: app/models/model.joblib")