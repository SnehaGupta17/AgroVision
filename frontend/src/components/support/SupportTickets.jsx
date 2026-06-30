import { Eye, RefreshCw, Ticket } from "lucide-react";
import { motion } from "framer-motion";

import { EmptyState, ErrorState, SupportSkeleton } from "./SupportShared";

const statusClasses = {
  Open: "bg-blue-50 text-blue-700 border-blue-100",
  "In Progress": "bg-orange-50 text-orange-700 border-orange-100",
  Resolved: "bg-green-50 text-green-700 border-green-100",
  Closed: "bg-gray-100 text-gray-600 border-gray-200"
};

const priorityClasses = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-green-50 text-green-700"
};

const formatDate = (value) => {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

export default function SupportTickets({ tickets, isLoading, isError, onRetry }) {
  if (isLoading) return <SupportSkeleton cards={3} />;

  if (isError) {
    return (
      <ErrorState
        title="Unable to load tickets"
        message="Please check that the support backend is running and try again."
        onRetry={onRetry}
      />
    );
  }

  if (!tickets.length) {
    return (
      <EmptyState
        title="No support tickets yet"
        message="Submitted support tickets will appear here with their latest status and priority."
        icon={Ticket}
      />
    );
  }

  return (
    <div className="space-y-3">
      {tickets.map((ticket, index) => {
        const status = ticket.status || "Open";
        const priority = ticket.priority || "Medium";
        const ticketId = ticket.ticket_id || ticket.id || `TICKET-${index + 1}`;

        return (
          <motion.div
            key={ticketId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-2xl border border-gray-100 bg-gray-50 p-4 hover:bg-white transition-colors"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-extrabold text-gray-500">{ticketId}</span>
                  <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${statusClasses[status] || statusClasses.Open}`}>
                    {status}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${priorityClasses[priority] || priorityClasses.Medium}`}>
                    {priority} Priority
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-gray-900 truncate">{ticket.subject || "Support request"}</h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span>Created: {formatDate(ticket.created_at || ticket.createdDate)}</span>
                  <span>Last Updated: {formatDate(ticket.updated_at || ticket.lastUpdated)}</span>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" /> View Details
              </button>
            </div>
          </motion.div>
        );
      })}

      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50"
      >
        <RefreshCw className="w-3.5 h-3.5" /> Refresh Tickets
      </button>
    </div>
  );
}
