import React from "react";

const WeatherDashboardSkeleton = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8 animate-pulse">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="h-8 w-52 bg-gray-100 rounded-full mb-3" />
        <div className="h-4 w-80 bg-gray-100 rounded-full" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="h-6 w-40 bg-gray-100 rounded-full mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="rounded-xl bg-gray-50 border border-gray-100 p-4 space-y-3">
                <div className="h-3 w-24 bg-gray-100 rounded-full" />
                <div className="h-7 w-20 bg-gray-100 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-52" />
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-64" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-96" />
    </div>
  );
};

export default WeatherDashboardSkeleton;
