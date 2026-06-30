import React from "react";
import { motion } from "framer-motion";
import { MapPin, Store } from "lucide-react";

const NearbyMarketsSection = ({ markets }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">Nearby Markets</h2>
        <p className="text-sm text-gray-500 mt-1">
          Nearby market yards with active demand and commodity focus.
        </p>
      </div>

      <div className="space-y-4">
        {markets.map((market, index) => (
          <motion.div
            key={market.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.25 }}
            className="rounded-xl border border-gray-100 bg-gray-50 p-4"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <Store className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{market.name}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {market.distance} away
                  </div>
                </div>
              </div>

              <span className="inline-flex px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                {market.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {market.commodities.map((commodity) => (
                <span
                  key={commodity}
                  className="px-2.5 py-1 rounded-full bg-white border border-gray-100 text-xs text-gray-600"
                >
                  {commodity}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NearbyMarketsSection;
