import React from "react";
import { AlertTriangle, BellRing } from "lucide-react";

const getSeverityStyles = (severity = "") => {
  const normalized = String(severity).toLowerCase();

  if (normalized === "high") {
    return {
      badge: "bg-red-50 text-red-700",
      border: "border-red-100",
      icon: "text-red-500"
    };
  }

  if (normalized === "medium") {
    return {
      badge: "bg-orange-50 text-orange-700",
      border: "border-orange-100",
      icon: "text-orange-500"
    };
  }

  return {
    badge: "bg-blue-50 text-blue-700",
    border: "border-blue-100",
    icon: "text-blue-500"
  };
};

const AlertsSection = ({ alerts }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <BellRing className="w-5 h-5 text-red-500" /> Weather Alerts
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Actionable field warnings based on upcoming conditions.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const styles = getSeverityStyles(alert.severity);

          return (
            <div
              key={alert.id}
              className={`rounded-xl border ${styles.border} bg-gray-50 p-4`}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className={`w-5 h-5 mt-0.5 ${styles.icon}`} />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles.badge}`}>
                      {alert.severity} severity
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {alert.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsSection;
