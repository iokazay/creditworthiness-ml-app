import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function FeatureChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return <p>Нет данных для визуализации</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="feature" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="importance" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
