import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const TopPerformingCrops = ({ crops }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">Top Performing Crops</h2>
        <p className="text-sm text-gray-500 mt-1">
          Crops with the strongest weekly momentum across tracked markets.
        </p>
      </div>

      <div className="space-y-4">
        {crops.map((crop, index) => (
          <motion.div
            key={crop.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.06, duration: 0.25 }}
            className="rounded-xl border border-gray-100 bg-gray-50 p-4"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="font-semibold text-gray-900">{crop.name}</div>
                <div className="text-xs text-gray-500">{crop.markets} active markets</div>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {crop.weeklyGrowth}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                Momentum Score
              </span>
              <span>{crop.momentum}/100</span>
            </div>

            <div className="h-2 rounded-full bg-white overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2E7D32] to-[#81C784]"
                style={{ width: `${crop.momentum}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopPerformingCrops;
