import React from "react";

const MarketDashboardSkeleton = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8 animate-pulse">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="h-8 w-64 bg-gray-100 rounded-full mb-3" />
        <div className="h-4 w-96 bg-gray-100 rounded-full" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="h-6 w-44 bg-gray-100 rounded-full mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="rounded-2xl border border-gray-100 bg-gray-50 p-5 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-gray-100" />
              <div className="h-3 w-24 bg-gray-100 rounded-full" />
              <div className="h-7 w-32 bg-gray-100 rounded-full" />
              <div className="h-4 w-28 bg-gray-100 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 h-96 bg-white rounded-2xl shadow-sm border border-gray-100" />
        <div className="space-y-6">
          <div className="h-72 bg-white rounded-2xl shadow-sm border border-gray-100" />
          <div className="h-72 bg-white rounded-2xl shadow-sm border border-gray-100" />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 h-96 bg-white rounded-2xl shadow-sm border border-gray-100" />
        <div className="h-96 bg-white rounded-2xl shadow-sm border border-gray-100" />
      </div>
    </div>
  );
};

export default MarketDashboardSkeleton;
