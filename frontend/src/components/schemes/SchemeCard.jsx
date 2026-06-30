import { Link } from "react-router-dom";
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Send,
  Share2
} from "lucide-react";

const statusStyles = {
  Eligible: "bg-green-50 text-green-700 border-green-100",
  "Possibly Eligible": "bg-yellow-50 text-yellow-700 border-yellow-100",
  "Not Eligible": "bg-red-50 text-red-700 border-red-100"
};

export default function SchemeCard({ scheme, compact = false }) {
  const status = scheme.eligibilityResult?.status || "Possibly Eligible";

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-green-100 transition-all flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-1 rounded-full">
              {scheme.category}
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider border px-2 py-1 rounded-full ${statusStyles[status]}`}>
              {status}
            </span>
          </div>
          <h3 className="font-extrabold text-gray-900 leading-snug">{scheme.name}</h3>
          <p className="text-[11px] text-gray-400 mt-1">{scheme.ministry}</p>
        </div>
        <button className="w-9 h-9 rounded-xl bg-gray-50 text-gray-400 hover:text-green-600 hover:bg-green-50 flex items-center justify-center shrink-0" title="Bookmark">
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed">{scheme.shortDescription}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
          <span className="font-bold text-gray-700 block mb-1">Benefits</span>
          <span className="text-gray-500 line-clamp-2">{scheme.benefits[0]}</span>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
          <span className="font-bold text-gray-700 block mb-1">Estimated Assistance</span>
          <span className="text-green-700 font-extrabold">
            {scheme.estimatedAssistance > 0 ? `Up to Rs. ${scheme.estimatedAssistance.toLocaleString("en-IN")}` : "Non-financial support"}
          </span>
        </div>
      </div>

      {!compact && (
        <div className="space-y-2 text-xs text-gray-500">
          <div className="flex items-start gap-2">
            <Calendar className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
            <span><span className="font-bold text-gray-700">Deadline:</span> {scheme.deadline || "Not announced"}</span>
          </div>
          <div className="flex items-start gap-2">
            <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
            <span><span className="font-bold text-gray-700">Documents:</span> {scheme.documents.slice(0, 3).join(", ")}</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
            <span>{scheme.eligibilityResult?.reason || scheme.eligibility.description}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-auto">
        <a
          href={scheme.website}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 text-xs flex items-center justify-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" /> Website
        </a>
        <Link
          to={`/schemes/${scheme.id}`}
          className="px-3 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 text-xs flex items-center justify-center gap-1.5"
        >
          Learn More
        </Link>
        <a
          href={scheme.website}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-2.5 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 text-xs flex items-center justify-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" /> Apply Now
        </a>
      </div>

      {!compact && (
        <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-50">
          <button className="text-[11px] font-bold text-gray-500 hover:text-green-600 flex items-center gap-1">
            <Download className="w-3.5 h-3.5" /> PDF
          </button>
          <button className="text-[11px] font-bold text-gray-500 hover:text-green-600 flex items-center gap-1">
            <Share2 className="w-3.5 h-3.5" /> Share
          </button>
          <button className="text-[11px] font-bold text-gray-500 hover:text-green-600 flex items-center gap-1">
            <Bookmark className="w-3.5 h-3.5" /> Bookmark
          </button>
        </div>
      )}
    </div>
  );
}
