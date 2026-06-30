import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp } from "lucide-react";

const MarketInsightsCard = ({ insights }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] rounded-2xl p-6 shadow-sm border border-orange-100"
    >
      <div className="flex items-center gap-2 mb-4 text-orange-600">
        <Lightbulb className="w-5 h-5" />
        <h2 className="font-bold">Market Insights</h2>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start gap-3 text-sm text-gray-700">
            <TrendingUp className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
            <span>{insight}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default MarketInsightsCard;
