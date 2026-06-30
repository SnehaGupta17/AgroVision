import { Download } from "lucide-react";
import { motion } from "framer-motion";

import { USER_GUIDES } from "../../data/supportContent";

export default function UserGuides() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
      {USER_GUIDES.map((guide, index) => (
        <motion.article
          key={guide.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex flex-col justify-between min-h-40"
        >
          <div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${guide.accent}`}>
              <guide.icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold text-gray-900">{guide.title}</h3>
            <p className="text-xs text-gray-500 mt-2 leading-5">{guide.description}</p>
          </div>
          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> View Guide
          </button>
        </motion.article>
      ))}
    </div>
  );
}
