import { motion } from "framer-motion";
import {
  Headphones,
  HelpCircle,
  LifeBuoy,
  MessageSquareHeart,
  RefreshCw,
  Ticket,
  WalletCards
} from "lucide-react";

import ContactSupportForm from "../components/support/ContactSupportForm";
import FeedbackForm from "../components/support/FeedbackForm";
import HelpCenterDashboard from "../components/support/HelpCenterDashboard";
import LiveSupportCards from "../components/support/LiveSupportCards";
import { Section } from "../components/support/SupportShared";
import SupportTickets from "../components/support/SupportTickets";
import UserGuides from "../components/support/UserGuides";
import { SUPPORT_STATS } from "../data/supportContent";
import { useSupportFeedback, useSupportTickets } from "../hooks/useSupport";

function StatTile({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm flex items-center gap-3"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
        <stat.icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-lg font-extrabold text-gray-900">{stat.value}</p>
        <p className="text-xs font-bold text-gray-400">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export default function Support() {
  const {
    tickets,
    isLoading,
    isError,
    refetch,
    submitTicket,
    isSubmittingTicket
  } = useSupportTickets();
  const { submitFeedback, isSubmittingFeedback } = useSupportFeedback();

  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
            <LifeBuoy className="w-8 h-8 text-green-600" /> Help & Support
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Search help articles, raise tickets, track requests, and share product feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Support
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {SUPPORT_STATS.map((stat, index) => (
          <StatTile key={stat.label} stat={stat} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-start">
        <div className="xl:col-span-3 space-y-6">
          <HelpCenterDashboard />

          <Section
            title="My Support Tickets"
            description="Track submitted requests and latest backend status."
            icon={Ticket}
          >
            <SupportTickets
              tickets={tickets}
              isLoading={isLoading}
              isError={isError}
              onRetry={refetch}
            />
          </Section>

          <Section
            title="User Guides"
            description="Practical guides for common AgroVision workflows."
            icon={WalletCards}
          >
            <UserGuides />
          </Section>
        </div>

        <div className="xl:col-span-2 space-y-6">
          <Section
            title="Contact Support"
            description="Submit a detailed support ticket with attachments."
            icon={Headphones}
          >
            <ContactSupportForm onSubmit={submitTicket} isSubmitting={isSubmittingTicket} />
          </Section>

          <Section
            title="Live Support"
            description="Choose the fastest channel for your issue."
            icon={HelpCircle}
          >
            <LiveSupportCards />
          </Section>

          <Section
            title="Feedback"
            description="Help improve AgroVision support and product workflows."
            icon={MessageSquareHeart}
          >
            <FeedbackForm onSubmit={submitFeedback} isSubmitting={isSubmittingFeedback} />
          </Section>
        </div>
      </div>
    </div>
  );
}
