import React from "react";
import { motion } from "framer-motion";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const CustomTooltip = ({ active, label, payload }) => {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2 text-sm">
      <div className="font-semibold text-gray-900 mb-1">{label}</div>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="text-gray-600" style={{ color: entry.color }}>
          {entry.name}: Rs. {entry.value.toLocaleString("en-IN")}
        </div>
      ))}
    </div>
  );
};

const PriceTrendChart = ({ trendData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">Price Trend</h2>
        <p className="text-sm text-gray-500 mt-1">
          Six-day price trend for major commodities in nearby markets.
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12 }}
              width={46}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="soybean" name="Soybean" stroke="#2E7D32" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="wheat" name="Wheat" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="maize" name="Maize" stroke="#0EA5E9" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="cotton" name="Cotton" stroke="#A855F7" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PriceTrendChart;
