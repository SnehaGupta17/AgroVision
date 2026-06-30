import { motion } from "framer-motion";
import { AlertCircle, Inbox, RefreshCw } from "lucide-react";

import { fieldClass, sectionMotion } from "./supportStyles";

export function Section({ title, description, icon: Icon, action, children, className = "" }) {
  return (
    <motion.section
      {...sectionMotion}
      className={`bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-gray-900">{title}</h2>
            {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </motion.section>
  );
}

export function TextField({ label, icon: Icon, as = "input", className = "", ...props }) {
  const Component = as;

  return (
    <label className="block">
      <span className="text-xs font-bold text-gray-500 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5" />} {label}
      </span>
      <Component {...props} className={`${fieldClass} ${className}`} />
    </label>
  );
}

export function EmptyState({ title, message, icon: Icon = Inbox }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-8 text-center">
      <Icon className="w-10 h-10 mx-auto text-gray-400 mb-3" />
      <h3 className="text-sm font-extrabold text-gray-800">{title}</h3>
      <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">{message}</p>
    </div>
  );
}

export function ErrorState({ title, message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-8 text-center">
      <AlertCircle className="w-10 h-10 mx-auto text-red-500 mb-3" />
      <h3 className="text-sm font-extrabold text-red-700">{title}</h3>
      <p className="text-xs text-red-600 mt-1 mb-4">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-red-100 text-red-600 text-xs font-bold hover:bg-red-100 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </button>
      )}
    </div>
  );
}

export function SupportSkeleton({ cards = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm animate-pulse">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3 flex-1">
              <div className="h-4 bg-gray-200 rounded-full w-2/3" />
              <div className="h-3 bg-gray-100 rounded-full w-1/2" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
