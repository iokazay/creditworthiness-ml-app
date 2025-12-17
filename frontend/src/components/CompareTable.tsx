import React from "react";

export default function CompareTable({ models }: { models: any[] }) {
  if (!models || models.length === 0) return <p>Нет данных о моделях</p>;

  return (
    <table className="min-w-full border border-gray-300 mt-2 text-sm">
      <thead className="bg-gray-100">
        <tr>
          <th className="border p-2">Модель</th>
          <th className="border p-2">Accuracy</th>
          <th className="border p-2">F1 Score</th>
          <th className="border p-2">ROC-AUC</th>
        </tr>
      </thead>
      <tbody>
        {models.map((m, i) => (
          <tr key={i}>
            <td className="border p-2 font-medium">{m.name}</td>
            <td className="border p-2">{m.accuracy}</td>
            <td className="border p-2">{m.f1}</td>
            <td className="border p-2">{m.roc_auc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
