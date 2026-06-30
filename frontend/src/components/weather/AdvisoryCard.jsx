import React from "react";
import { Lightbulb } from "lucide-react";

const AdvisoryCard = ({ advisory }) => {
  return (
    <div className="bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] rounded-2xl p-6 shadow-sm border border-orange-100">
      <div className="flex items-center gap-2 mb-3 text-orange-600">
        <Lightbulb className="w-5 h-5" />
        <h2 className="font-bold">Farming Weather Advisory</h2>
      </div>
      <p className="text-gray-700 text-sm leading-relaxed">
        {advisory}
      </p>
    </div>
  );
};

export default AdvisoryCard;
