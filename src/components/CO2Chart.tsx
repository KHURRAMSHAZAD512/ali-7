"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { co2Data } from "@/lib/climateData";

export default function CO2Chart() {
  return (
    <div className="bg-white dark:bg-[#041427] p-6 rounded-2xl shadow-lg w-full max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-green-600 mb-4">🌫️ CO₂ Concentration</h2>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={co2Data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="co2" stroke="#22C55E" fill="#A7F3D0" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
