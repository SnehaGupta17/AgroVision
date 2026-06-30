import React from "react";
import { motion } from "framer-motion";

const formatCurrency = (value) => `Rs. ${value.toLocaleString("en-IN")}`;

const MarketPriceTable = ({ rows }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">Market Price Table</h2>
        <p className="text-sm text-gray-500 mt-1">
          Snapshot of min, max, and modal prices across active mandis.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500 border-b border-gray-100">
              <th className="py-3 pr-4">Commodity</th>
              <th className="py-3 pr-4">Market</th>
              <th className="py-3 pr-4">Min Price</th>
              <th className="py-3 pr-4">Modal Price</th>
              <th className="py-3 pr-4">Max Price</th>
              <th className="py-3">Arrivals</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <motion.tr
                key={`${row.commodity}-${row.market}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className="border-b border-gray-50 last:border-b-0"
              >
                <td className="py-4 pr-4 font-semibold text-gray-900">{row.commodity}</td>
                <td className="py-4 pr-4 text-gray-600">{row.market}</td>
                <td className="py-4 pr-4 text-gray-600">{formatCurrency(row.minPrice)}</td>
                <td className="py-4 pr-4 text-[#2E7D32] font-semibold">{formatCurrency(row.modalPrice)}</td>
                <td className="py-4 pr-4 text-gray-600">{formatCurrency(row.maxPrice)}</td>
                <td className="py-4 text-gray-600">{row.arrivals}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketPriceTable;
