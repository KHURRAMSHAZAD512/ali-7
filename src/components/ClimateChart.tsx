"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { tempData } from "@/lib/climateData";

export default function ClimateChart() {
  return (
    <div className="bg-white dark:bg-[#041427] p-6 rounded-2xl shadow-lg w-full max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">🌡️ Temperature Trends</h2>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={tempData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temperature" stroke="#3B82F6" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
