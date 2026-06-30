import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  ChevronDown,
  CloudSun,
  Landmark,
  Search,
  Shield,
  Sprout,
  TrendingUp,
  User
} from "lucide-react";

import { SUPPORT_CATEGORIES, SUPPORT_FAQS } from "../../data/supportContent";
import { EmptyState, Section } from "./SupportShared";

const categoryIcons = {
  "Crop Recommendation": Sprout,
  Weather: CloudSun,
  "Market Intelligence": TrendingUp,
  "Government Schemes": Landmark,
  Analytics: BarChart3,
  Profile: User,
  Notifications: Bell,
  Account: Shield
};

export default function HelpCenterDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(SUPPORT_FAQS[0]?.id);

  const filteredFaqs = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return SUPPORT_FAQS.filter((faq) => {
      const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        faq.question.toLowerCase().includes(normalizedSearch) ||
        faq.answer.toLowerCase().includes(normalizedSearch) ||
        faq.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <Section title="Help Center" description="Search AgroVision FAQs by product area." icon={Search}>
      <div className="relative mb-4">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search crop, weather, account, tickets..."
          className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {SUPPORT_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category] || Search;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? "border-green-500 bg-green-50 text-green-700"
                  : "border-gray-100 bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                layout
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="rounded-2xl border border-gray-100 bg-gray-50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : faq.id)}
                  className="w-full px-4 py-4 flex items-start justify-between gap-4 text-left hover:bg-white transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-green-600">
                      {faq.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-gray-900 mt-1">{faq.question}</h3>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 mt-1 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="px-4 pb-4 text-sm leading-6 text-gray-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {!filteredFaqs.length && (
        <EmptyState
          title="No FAQs found"
          message="Try another keyword or choose a different support category."
          icon={Search}
        />
      )}
    </Section>
  );
}
