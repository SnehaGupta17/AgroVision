import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Package } from "lucide-react";

const formatCurrency = (value) => `Rs. ${value.toLocaleString("en-IN")}/qtl`;

const getTrendStyles = (trend = "") => {
  const normalized = String(trend).toLowerCase();

  if (normalized === "up") {
    return {
      accent: "bg-green-50 text-green-700",
      border: "border-green-100",
      icon: ArrowUpRight,
      iconClassName: "text-green-600"
    };
  }

  if (normalized === "down") {
    return {
      accent: "bg-red-50 text-red-700",
      border: "border-red-100",
      icon: ArrowDownRight,
      iconClassName: "text-red-600"
    };
  }

  return {
    accent: "bg-blue-50 text-blue-700",
    border: "border-blue-100",
    icon: ArrowRight,
    iconClassName: "text-blue-600"
  };
};

const TopCommoditiesGrid = ({ commodities }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">Top Commodities</h2>
        <p className="text-sm text-gray-500 mt-1">
          Live market movers with modal price direction and short-term trend.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {commodities.map((commodity, index) => {
          const styles = getTrendStyles(commodity.trend);
          const TrendIcon = styles.icon;

          return (
            <motion.div
              key={commodity.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className={`rounded-2xl border ${styles.border} bg-gray-50 p-5 hover:bg-white transition-colors`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <Package className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${styles.accent}`}>
                  <TrendIcon className={`w-3.5 h-3.5 ${styles.iconClassName}`} />
                  {commodity.trend}
                </span>
              </div>

              <div className="text-sm text-gray-500 mb-1">{commodity.name}</div>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(commodity.modalPrice)}
              </div>
              <div className={`text-sm font-medium ${styles.iconClassName}`}>
                {commodity.priceChange > 0 ? "+" : ""}
                {commodity.priceChange} since yesterday
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default TopCommoditiesGrid;
