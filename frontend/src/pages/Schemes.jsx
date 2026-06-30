import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Bell,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Download,
  ExternalLink,
  FileCheck2,
  Filter,
  Landmark,
  Loader2,
  MapPin,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  WalletCards
} from "lucide-react";

import { SchemeCardSkeleton } from "../components/common/Skeleton";
import SchemeCard from "../components/schemes/SchemeCard";
import {
  DEFAULT_ELIGIBILITY_INPUT,
  GOVERNMENT_SCHEMES,
  SCHEME_CATEGORIES,
  assessSchemeEligibility
} from "../data/governmentSchemes";
import {
  useGovernmentScheme,
  useGovernmentSchemeEligibilityCheck,
  useGovernmentSchemes,
  useRecommendedGovernmentSchemes
} from "../hooks/useGovernmentSchemes";

const filterDefaults = {
  search: "",
  state: "All",
  category: "All",
  eligibility: "All",
  department: "All",
  benefitsRange: "All"
};

const formatMoney = (amount) => {
  if (!amount) return "Non-financial";
  if (amount >= 100000) return `Up to Rs. ${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)}L`;
  return `Up to Rs. ${amount.toLocaleString("en-IN")}`;
};

const deriveDepartments = (schemes) => ["All", ...Array.from(new Set(schemes.map((scheme) => scheme.department))).sort()];
const deriveStates = (schemes) => ["All", ...Array.from(new Set(schemes.map((scheme) => scheme.state))).sort()];

function SchemesHero({ recommendedCount }) {
  return (
    <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(135deg,#ffffff_0_1px,transparent_1px_18px)]" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> AI Scheme Advisor
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Government Schemes</h1>
          <p className="text-green-50 max-w-2xl text-sm sm:text-base leading-relaxed">
            Discover income support, insurance, irrigation, equipment, credit and sustainability programs matched to your farm profile.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              DEFAULT_ELIGIBILITY_INPUT.state,
              DEFAULT_ELIGIBILITY_INPUT.district,
              `${DEFAULT_ELIGIBILITY_INPUT.farmSize} acres`,
              DEFAULT_ELIGIBILITY_INPUT.soilType,
              `${DEFAULT_ELIGIBILITY_INPUT.waterAvailability} water`,
              DEFAULT_ELIGIBILITY_INPUT.preferredCrops.slice(0, 2).join(", ")
            ].map((item) => (
              <span key={item} className="rounded-full bg-white/12 border border-white/15 px-3 py-1 text-xs font-semibold text-white">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 min-w-[260px]">
          <div className="rounded-2xl bg-white/12 border border-white/15 p-4">
            <p className="text-3xl font-extrabold">{recommendedCount}</p>
            <p className="text-xs text-green-50">Recommended matches</p>
          </div>
          <div className="rounded-2xl bg-white/12 border border-white/15 p-4">
            <p className="text-3xl font-extrabold">{GOVERNMENT_SCHEMES.length}</p>
            <p className="text-xs text-green-50">Schemes indexed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterPanel({ filters, setFilters, schemes }) {
  const departments = useMemo(() => deriveDepartments(schemes), [schemes]);
  const states = useMemo(() => deriveStates(schemes), [schemes]);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <Filter className="w-4 h-4 text-green-600" /> Browse All Schemes
        </h2>
        <button
          onClick={() => setFilters(filterDefaults)}
          className="text-xs font-bold text-gray-400 hover:text-green-600"
        >
          Reset
        </button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={filters.search}
          onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
          placeholder="Search schemes, benefits, crops or departments..."
          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {SCHEME_CATEGORIES.map((category) => {
          const active = filters.category === category;
          return (
            <button
              key={category}
              onClick={() => setFilters((current) => ({ ...current, category: active ? "All" : category }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                active ? "bg-green-600 text-white border-green-600" : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <select value={filters.state} onChange={(event) => setFilters((current) => ({ ...current, state: event.target.value }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700">
          {states.map((state) => <option key={state}>{state}</option>)}
        </select>
        <select value={filters.eligibility} onChange={(event) => setFilters((current) => ({ ...current, eligibility: event.target.value }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700">
          {["All", "Eligible", "Possibly Eligible", "Not Eligible"].map((status) => <option key={status}>{status}</option>)}
        </select>
        <select value={filters.department} onChange={(event) => setFilters((current) => ({ ...current, department: event.target.value }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700">
          {departments.map((department) => <option key={department}>{department}</option>)}
        </select>
        <select value={filters.benefitsRange} onChange={(event) => setFilters((current) => ({ ...current, benefitsRange: event.target.value }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700">
          {["All", "Non-financial", "Under Rs. 50,000", "Rs. 50,000 - Rs. 2,00,000", "Above Rs. 2,00,000"].map((range) => <option key={range}>{range}</option>)}
        </select>
        <select value={filters.category} onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700">
          {["All", ...SCHEME_CATEGORIES].map((category) => <option key={category}>{category}</option>)}
        </select>
      </div>
    </div>
  );
}

function EligibilityChecker({ onResults }) {
  const [input, setInput] = useState(DEFAULT_ELIGIBILITY_INPUT);
  const [results, setResults] = useState(null);
  const eligibilityCheck = useGovernmentSchemeEligibilityCheck();

  const update = (field, value) => setInput((current) => ({ ...current, [field]: value }));

  const handleCheck = async (event) => {
    event.preventDefault();
    const response = await eligibilityCheck.mutateAsync(input);
    setResults(response);
    onResults?.(response);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-green-600" /> Eligibility Checker
        </h2>
        <p className="text-xs text-gray-400 mt-1">Instantly classify eligible, partial and not eligible schemes.</p>
      </div>

      <form onSubmit={handleCheck} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={input.state} onChange={(event) => update("state", event.target.value)} placeholder="State" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <input value={input.district} onChange={(event) => update("district", event.target.value)} placeholder="District" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <input value={input.farmSize} onChange={(event) => update("farmSize", event.target.value)} placeholder="Farm Size" type="number" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <select value={input.farmerCategory} onChange={(event) => update("farmerCategory", event.target.value)} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm">
            {["Small & Marginal Farmers", "All Landholder Farmers", "Women Farmers", "Young Farmers", "Organic Farmers", "Dryland Farmers", "Tenant Farmers", "Sharecroppers", "FPO Members"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={input.gender} onChange={(event) => update("gender", event.target.value)} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm">
            {["Male", "Female", "Other"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <input value={input.age} onChange={(event) => update("age", event.target.value)} placeholder="Age" type="number" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <input value={input.annualIncome} onChange={(event) => update("annualIncome", event.target.value)} placeholder="Annual Income" type="number" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <select value={input.landOwnership} onChange={(event) => update("landOwnership", event.target.value)} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm">
            {["Owner", "Joint Owner", "Tenant", "Lease"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <input value={input.crop} onChange={(event) => update("crop", event.target.value)} placeholder="Crop" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm" />
          <select value={input.soilType} onChange={(event) => update("soilType", event.target.value)} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm">
            {["Black Soil", "Alluvial Soil", "Red Soil", "Sandy Soil", "Laterite Soil", "Loamy Soil"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={input.waterAvailability} onChange={(event) => update("waterAvailability", event.target.value)} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm">
            {["Low", "Moderate", "High"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <button disabled={eligibilityCheck.isPending} className="w-full rounded-xl bg-green-600 text-white font-bold py-3 hover:bg-green-700 disabled:opacity-60 flex items-center justify-center gap-2">
          {eligibilityCheck.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileCheck2 className="w-4 h-4" />} Check Eligibility
        </button>
      </form>

      {results && (
        <div className="mt-4 space-y-3">
          {[
            ["Eligible Schemes", results.eligible, "green"],
            ["Partially Eligible Schemes", results.partiallyEligible, "yellow"],
            ["Not Eligible Schemes", results.notEligible, "red"]
          ].map(([title, items, color]) => (
            <div key={title} className={`rounded-xl border p-3 ${color === "green" ? "bg-green-50 border-green-100" : color === "yellow" ? "bg-yellow-50 border-yellow-100" : "bg-red-50 border-red-100"}`}>
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className={`text-xs font-extrabold ${color === "green" ? "text-green-800" : color === "yellow" ? "text-yellow-800" : "text-red-800"}`}>{title}</p>
                <span className="text-xs font-black text-gray-700">{items.length}</span>
              </div>
              <div className="space-y-1.5">
                {items.slice(0, 3).map((scheme) => (
                  <Link key={scheme.id} to={`/schemes/${scheme.id}`} className="block truncate text-xs font-semibold text-gray-700 hover:text-green-700">
                    {scheme.name}
                  </Link>
                ))}
                {items.length === 0 && <p className="text-xs text-gray-400">No schemes in this bucket.</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FutureReadyPanel() {
  const items = [
    { label: "Application Tracking", icon: FileCheck2 },
    { label: "Saved Schemes", icon: Bookmark },
    { label: "Bookmarked Schemes", icon: Star },
    { label: "Notifications", icon: Bell }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
      <h2 className="font-bold text-gray-900 mb-4">Application Status</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-gray-400 flex items-center justify-center">
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-700 text-sm">{item.label}</p>
              <p className="text-[10px] text-gray-400">Future ready</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SchemeDetail({ schemeId }) {
  const { data: scheme, isLoading, isError } = useGovernmentScheme(schemeId);

  if (isLoading) {
    return <SchemeCardSkeleton />;
  }

  if (isError || !scheme) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h1 className="text-xl font-bold text-gray-900">Scheme not found</h1>
        <Link to="/schemes" className="text-green-700 font-bold text-sm mt-3 inline-flex">Back to schemes</Link>
      </div>
    );
  }

  const sections = [
    ["Overview", scheme.description],
    ["Objectives", scheme.objectives],
    ["Benefits", scheme.benefits],
    ["Eligibility", [scheme.eligibility.farmerCategories.join(", "), `Maximum farm size: ${scheme.eligibility.maxFarmSize} acres`]],
    ["Required Documents", scheme.documents],
    ["Application Process", scheme.applicationProcess],
    ["Important Dates", scheme.importantDates],
    ["FAQs", scheme.faqs.map((faq) => `${faq.question} ${faq.answer}`)],
    ["Contact Information", scheme.contact]
  ];

  return (
    <div className="space-y-6">
      <Link to="/schemes" className="inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800">
        <ChevronLeft className="w-4 h-4" /> Back to schemes
      </Link>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row justify-between gap-5">
          <div>
            <span className="inline-flex px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold mb-3">{scheme.category}</span>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{scheme.name}</h1>
            <p className="text-gray-500 max-w-3xl">{scheme.shortDescription}</p>
            <p className="text-xs text-gray-400 mt-3">{scheme.ministry} - {scheme.department}</p>
          </div>
          <div className="flex flex-wrap gap-2 h-fit">
            <a href={scheme.website} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-green-600 text-white font-bold text-sm hover:bg-green-700 inline-flex items-center gap-2">
              <Send className="w-4 h-4" /> Apply Now
            </a>
            <button className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 inline-flex items-center gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 inline-flex items-center gap-2">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {sections.map(([title, content]) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-3">{title}</h2>
              {Array.isArray(content) ? (
                <ul className="space-y-2 text-sm text-gray-600">
                  {content.map((item) => <li key={item} className="flex gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />{item}</li>)}
                </ul>
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3">Quick Facts</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4"><span className="text-gray-500">Assistance</span><span className="font-bold text-gray-800">{formatMoney(scheme.estimatedAssistance)}</span></div>
              <div className="flex justify-between gap-4"><span className="text-gray-500">Deadline</span><span className="font-bold text-gray-800 text-right">{scheme.deadline}</span></div>
              <div className="flex justify-between gap-4"><span className="text-gray-500">State</span><span className="font-bold text-gray-800">{scheme.state}</span></div>
            </div>
          </div>
          <a href={scheme.website} target="_blank" rel="noreferrer" className="w-full rounded-xl bg-gray-900 text-white font-bold py-3 flex items-center justify-center gap-2 hover:bg-gray-800">
            <ExternalLink className="w-4 h-4" /> Official Website
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Schemes() {
  const { schemeId } = useParams();
  const [filters, setFilters] = useState(filterDefaults);
  const [checkerResults, setCheckerResults] = useState(null);
  const schemesQuery = useGovernmentSchemes();
  const recommendedQuery = useRecommendedGovernmentSchemes();

  const schemes = useMemo(
    () =>
      (schemesQuery.data || []).map((scheme) => ({
        ...scheme,
        eligibilityResult: scheme.eligibilityResult || assessSchemeEligibility(scheme, DEFAULT_ELIGIBILITY_INPUT)
      })),
    [schemesQuery.data]
  );

  const recommended = useMemo(
    () =>
      (recommendedQuery.data || []).map((scheme) => ({
        ...scheme,
        eligibilityResult: scheme.eligibilityResult || assessSchemeEligibility(scheme, DEFAULT_ELIGIBILITY_INPUT)
      })),
    [recommendedQuery.data]
  );

  const filteredSchemes = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return schemes.filter((scheme) => {
      const matchesSearch = !search || [scheme.name, scheme.shortDescription, scheme.category, scheme.department, scheme.ministry].join(" ").toLowerCase().includes(search);
      const matchesState = filters.state === "All" || scheme.state === filters.state || scheme.state === "Central";
      const matchesCategory = filters.category === "All" || scheme.category === filters.category;
      const matchesEligibility = filters.eligibility === "All" || scheme.eligibilityResult?.status === filters.eligibility;
      const matchesDepartment = filters.department === "All" || scheme.department === filters.department;
      const amount = Number(scheme.estimatedAssistance) || 0;
      const matchesRange =
        filters.benefitsRange === "All" ||
        (filters.benefitsRange === "Non-financial" && amount === 0) ||
        (filters.benefitsRange === "Under Rs. 50,000" && amount > 0 && amount < 50000) ||
        (filters.benefitsRange === "Rs. 50,000 - Rs. 2,00,000" && amount >= 50000 && amount <= 200000) ||
        (filters.benefitsRange === "Above Rs. 2,00,000" && amount > 200000);

      return matchesSearch && matchesState && matchesCategory && matchesEligibility && matchesDepartment && matchesRange;
    });
  }, [filters, schemes]);

  const recentlyAdded = useMemo(() => schemes.filter((scheme) => scheme.recentlyAdded).slice(0, 4), [schemes]);
  const featured = useMemo(() => schemes.filter((scheme) => scheme.featured).slice(0, 12), [schemes]);

  if (schemeId) {
    return (
      <div className="max-w-7xl mx-auto pb-8">
        <SchemeDetail schemeId={schemeId} />
      </div>
    );
  }

  if (schemesQuery.isLoading || recommendedQuery.isLoading) {
    return (
      <div className="max-w-7xl mx-auto pb-8 space-y-6">
        <SchemesHero recommendedCount={0} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item) => <SchemeCardSkeleton key={item} />)}
        </div>
      </div>
    );
  }

  if (schemesQuery.isError || recommendedQuery.isError) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900">Unable to load schemes</h1>
          <p className="text-gray-500 text-sm mt-2">Please check the backend connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <SchemesHero recommendedCount={recommended.length} />

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-green-600" /> Recommended For You
            </h2>
            <p className="text-sm text-gray-500">Ranked using farmer state, farm size, water source, soil and crop preferences.</p>
          </div>
        </div>
        {recommended.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-500">No recommendations available yet.</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommended.map((scheme, index) => (
              <motion.div key={scheme.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <SchemeCard scheme={scheme} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <FilterPanel filters={filters} setFilters={setFilters} schemes={schemes} />

          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-gray-900">Featured National Schemes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} compact />)}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-900">Browse All Schemes ({filteredSchemes.length})</h2>
            </div>
            {filteredSchemes.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
                <AlertCircle className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-1">No schemes match your filters</h3>
                <p className="text-sm text-gray-500">Try clearing search or broadening category and eligibility filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredSchemes.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} compact />)}
              </div>
            )}
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <EligibilityChecker onResults={setCheckerResults} />

          {checkerResults && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-3">Eligible Schemes</h2>
              <div className="space-y-2">
                {checkerResults.eligible.slice(0, 4).map((scheme) => (
                  <Link key={scheme.id} to={`/schemes/${scheme.id}`} className="block rounded-xl bg-green-50 border border-green-100 p-3 text-sm font-bold text-green-800">
                    {scheme.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" /> Recently Added Schemes
            </h2>
            <div className="space-y-3">
              {recentlyAdded.map((scheme) => (
                <Link key={scheme.id} to={`/schemes/${scheme.id}`} className="block rounded-xl border border-gray-100 bg-gray-50 p-3 hover:bg-green-50 hover:border-green-100">
                  <div className="flex justify-between gap-3">
                    <p className="font-bold text-gray-800 text-sm">{scheme.name}</p>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-full h-fit">New</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">{scheme.category}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">Quick Links</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Apply Now", icon: Send },
                { label: "Download PDF", icon: Download },
                { label: "Share", icon: Share2 },
                { label: "Bookmark", icon: Bookmark },
                { label: "Track Status", icon: FileCheck2 },
                { label: "Benefits", icon: WalletCards }
              ].map((item) => (
                <button key={item.label} className="rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs font-bold text-gray-700 hover:bg-green-50 hover:text-green-700 flex flex-col items-center gap-2">
                  <item.icon className="w-4 h-4" /> {item.label}
                </button>
              ))}
            </div>
          </div>

          <FutureReadyPanel />
        </aside>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Landmark className="w-4 h-4 text-green-600" /> Scheme Coverage Snapshot
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl bg-green-50 border border-green-100 p-4">
            <CheckCircle2 className="w-5 h-5 text-green-700 mb-2" />
            <p className="font-extrabold text-gray-900">{schemes.filter((scheme) => scheme.eligibilityResult?.status === "Eligible").length} eligible matches</p>
            <p className="text-xs text-gray-500 mt-1">Based on current profile defaults or backend recommendation response.</p>
          </div>
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <MapPin className="w-5 h-5 text-blue-700 mb-2" />
            <p className="font-extrabold text-gray-900">{deriveStates(schemes).length - 1} state scopes</p>
            <p className="text-xs text-gray-500 mt-1">Includes central and state-targeted schemes.</p>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
            <Calendar className="w-5 h-5 text-amber-700 mb-2" />
            <p className="font-extrabold text-gray-900">Future tracking ready</p>
            <p className="text-xs text-gray-500 mt-1">Prepared for saved schemes, notifications and application status APIs.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
