import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

import { SUPPORT_CHANNELS } from "../../data/supportContent";

export default function LiveSupportCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {SUPPORT_CHANNELS.map((channel, index) => (
        <motion.div
          key={channel.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="rounded-2xl border border-gray-100 bg-gray-50 p-4"
        >
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${channel.color}`}>
              <channel.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-extrabold text-gray-900">{channel.title}</h3>
              <p className="text-xs text-gray-500 mt-1 leading-5">{channel.description}</p>
              {channel.action ? (
                <a
                  href={channel.action}
                  target={channel.action.startsWith("http") ? "_blank" : undefined}
                  rel={channel.action.startsWith("http") ? "noreferrer" : undefined}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-700 hover:text-green-800"
                >
                  {channel.value} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="mt-3 inline-flex rounded-full bg-white border border-gray-100 px-3 py-1 text-xs font-bold text-gray-500">
                  {channel.value}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
