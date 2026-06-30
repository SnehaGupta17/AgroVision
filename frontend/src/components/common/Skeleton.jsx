import React from 'react';

// Shimmer class utility for Tailwind
const shimmer = "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-gray-100 before:to-transparent";

export function CardSkeleton() {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-6 space-y-4 ${shimmer}`}>
      <div className="h-6 bg-gray-200 rounded-full w-2/3" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
      </div>
      <div className="h-10 bg-gray-200 rounded-lg w-full mt-4" />
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between ${shimmer}`}>
      <div className="space-y-3 flex-1">
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-8 bg-gray-200 rounded-lg w-1/2" />
      </div>
      <div className="w-12 h-12 rounded-xl bg-gray-200 shrink-0 ml-4" />
    </div>
  );
}

export function SchemeCardSkeleton() {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between h-[320px] shadow-sm relative ${shimmer}`}>
      <div className="space-y-4">
        {/* Header (Title & Category) */}
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-4">
            <div className="h-6 bg-gray-200 rounded-lg w-3/4" />
            <div className="h-5 bg-gray-200 rounded-full w-20 shrink-0" />
          </div>
          <div className="h-4 bg-gray-200 rounded-full w-24" />
        </div>
        {/* Description */}
        <div className="space-y-2 mt-4">
          <div className="h-3.5 bg-gray-200 rounded w-full" />
          <div className="h-3.5 bg-gray-200 rounded w-5/6" />
        </div>
        {/* Eligibility & Benefits short summaries */}
        <div className="space-y-2 mt-4 pt-4 border-t border-gray-50">
          <div className="h-3 bg-gray-200 rounded w-1/2" />
          <div className="h-3 bg-gray-200 rounded w-2/3" />
        </div>
      </div>
      {/* Footer Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="h-10 bg-gray-200 rounded-xl w-full" />
        <div className="h-10 bg-gray-200 rounded-xl w-full" />
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-6 h-[350px] flex flex-col justify-between ${shimmer}`}>
      <div className="flex justify-between items-center mb-6">
        <div className="h-5 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-16" />
      </div>
      <div className="flex-1 flex items-end gap-3 px-2 pb-4">
        <div className="bg-gray-200 rounded-t-lg w-full h-[60%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[40%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[85%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[50%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[70%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[90%]" />
        <div className="bg-gray-200 rounded-t-lg w-full h-[35%]" />
      </div>
      <div className="h-3 bg-gray-200 rounded w-full mt-2" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm ${shimmer}`}>
      <div className="h-14 bg-gray-50 border-b border-gray-100 flex items-center px-6 justify-between">
        <div className="h-5 bg-gray-200 rounded w-1/4" />
        <div className="h-4 bg-gray-200 rounded w-16" />
      </div>
      <div className="p-6 space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
            <div className="h-4 bg-gray-200 rounded w-1/6" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-4 bg-gray-200 rounded w-12" />
            <div className="h-4 bg-gray-200 rounded w-20" />
            <div className="h-4 bg-gray-200 rounded w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
