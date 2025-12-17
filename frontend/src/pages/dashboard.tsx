import React, { useEffect, useState } from "react";
import { API } from "../api";
import FeatureChart from "../components/FeatureChart";
import CompareTable from "../components/CompareTable";

export default function Dashboard() {
  const [importance, setImportance] = useState<any[]>([]);
  const [models, setModels] = useState<any[]>([]);
  const [form, setForm] = useState({
    age: "",
    income: "",
    loan_amount: "",
    credit_score: "",
    employment_years: "",
  });
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    API.get("/importance").then((res) => setImportance(res.data.features || []));
    API.get("/compare").then((res) => setModels(res.data.models || []));
  }, []);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await API.post("/predict", form);
      setResult(res.data);
    } catch (err) {
      alert("Ошибка при отправке данных на сервер");
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">
        Сравнительный анализ кредитоспособности клиентов банка
        <br />
        с помощью методов машинного обучения
        <br />
        с визуализацией важности признаков и реализацией микросервиса
      </h1>

      {/* 🧾 Форма подачи заявки */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">💼 Подать заявку на кредит</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="age"
            placeholder="Возраст"
            type="number"
            value={form.age}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="income"
            placeholder="Месячный доход (₸)"
            type="number"
            value={form.income}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="loan_amount"
            placeholder="Сумма кредита (₸)"
            type="number"
            value={form.loan_amount}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="credit_score"
            placeholder="Кредитный балл"
            type="number"
            value={form.credit_score}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="employment_years"
            placeholder="Стаж работы (лет)"
            type="number"
            value={form.employment_years}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          <button
            type="submit"
            className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded mt-2"
          >
            📊 Рассчитать кредитоспособность
          </button>
        </form>

        {result && (
          <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 p-4">
            <p className="font-semibold text-blue-700">
              Результат анализа:
            </p>
            <p>
              Вероятность одобрения:{" "}
              <b>{(result.probability * 100).toFixed(2)}%</b>
            </p>
            <p>
              Решение:{" "}
              <b className={result.approved ? "text-green-600" : "text-red-600"}>
                {result.approved ? "Одобрено ✅" : "Отказано ❌"}
              </b>
            </p>
          </div>
        )}
      </div>

      {/* Графики и анализ ниже */}
      <div className="bg-white shadow-md rounded-lg p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">📊 Важность признаков</h2>
        <FeatureChart data={importance} />
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">⚖️ Сравнение моделей</h2>
        <CompareTable models={models} />
      </div>
    </div>
  );
}
