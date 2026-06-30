import React, { useState, useEffect } from 'react';
import {
  Bot,
  Sprout,
  Landmark,
  History,
  BarChart3,
  Lightbulb,
  MapPin,
  Calendar,
  ChevronRight,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';

import DashboardStats from '../components/dashboard/DashboardStats';
import { useLiveLocation } from '../hooks/useLiveLocation';
import RecentRecommendationCard from '../components/dashboard/RecentRecommendationCard';
import WeatherCard from '../components/dashboard/WeatherCard';
import { getAuthUser } from '../services/authService';


const SCHEMES_DATABASE_MOCK = [
  {
    id: "pm-kisan",
    name: "PM-Kisan Samman Nidhi",
    shortDescription: "Direct income support of ₹6,000 per year for landholding farmer families across India.",
    state: "Central",
    eligibility: { tags: ["Small & Marginal Farmers", "All Landholder Farmers"] }
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana",
    shortDescription: "Affordable crop insurance coverage against natural calamities, pests, and diseases.",
    state: "Central",
    eligibility: { tags: ["All Landholder Farmers", "Dryland Farmers"] }
  },
  {
    id: "pmksy",
    name: "Pradhan Mantri Krishi Sinchayee Yojana (Per Drop More Crop)",
    shortDescription: "Get up to 55% subsidy on drip and sprinkler micro-irrigation systems.",
    state: "Central",
    eligibility: { tags: ["Small & Marginal Farmers", "Dryland Farmers"] }
  },
  {
    id: "namo-shetkari",
    name: "Namo Shetkari Mahasanman Nidhi Yojana",
    shortDescription: "Additional ₹6,000 yearly income support for registered farmers in Maharashtra.",
    state: "Maharashtra",
    eligibility: { tags: ["Small & Marginal Farmers", "All Landholder Farmers"] }
  }
];

const Dashboard = () => {
  const authUser = getAuthUser();
  const displayName = authUser?.name || "Farmer";
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const liveLocation = useLiveLocation();
  const weatherLocation =
    liveLocation.district && liveLocation.state
      ? {
          district: liveLocation.district,
          state: liveLocation.state
        }
      : undefined;

  const [recommendedScheme, setRecommendedScheme] = useState({
    name: "PM-Kisan Samman Nidhi",
    description: "You might be eligible for Rs. 6,000/year minimum income support.",
    fetchedAt: null
  });
  const [refreshingScheme, setRefreshingScheme] = useState(false);

  const loadRecommendedScheme = () => {
    const cached = localStorage.getItem('government_schemes_recommendation');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.matchedSchemes && parsed.matchedSchemes.length > 0) {
          const top = parsed.matchedSchemes[0];
          setRecommendedScheme({
            name: top.name,
            description: top.matchReason || top.shortDescription,
            fetchedAt: parsed.fetchedAt
          });
          return;
        }
      } catch (e) {
        console.error(e);
      }
    }
    setRecommendedScheme({
      name: "PM-Kisan Samman Nidhi",
      description: "You might be eligible for Rs. 6,000/year minimum income support.",
      fetchedAt: null
    });
  };

  useEffect(() => {
    loadRecommendedScheme();
  }, []);

  const handleRefreshScheme = () => {
    setRefreshingScheme(true);
    setTimeout(() => {
      let activeProfile = {
        state: 'Maharashtra',
        farmSize: 3.5,
        waterSource: 'Rainfed',
        soilType: 'Black',
        farmerType: 'Small & Marginal Farmers',
        crops: 'Cotton'
      };

      try {
        const historyJSON = localStorage.getItem('agrovision_recommendation_history');
        if (historyJSON) {
          const records = JSON.parse(historyJSON);
          if (records && records.length > 0) {
            const latest = records[0];
            activeProfile = {
              state: latest.state || 'Maharashtra',
              farmSize: Number(latest.farm_size) || 3.5,
              waterSource: latest.water_availability || 'Rainfed',
              soilType: latest.soil_type || 'Black',
              farmerType: Number(latest.farm_size) <= 5 ? 'Small & Marginal Farmers' : 'All Landholder Farmers',
              crops: latest.recommended_crop || 'Cotton'
            };
          }
        }
      } catch (e) {
        console.error(e);
      }

      const matched = SCHEMES_DATABASE_MOCK.map(scheme => {
        let score = 50;
        if (scheme.state === activeProfile.state) score += 35;
        else if (scheme.state === 'Central') score += 25;

        if (scheme.eligibility.tags.includes(activeProfile.farmerType)) score += 15;
        if (activeProfile.waterSource.toLowerCase() === 'rainfed' && scheme.eligibility.tags.includes('Dryland Farmers')) score += 10;

        score = Math.min(score, 98);
        let matchReason = "";
        if (scheme.id === 'namo-shetkari') {
          matchReason = `As a registered PM-Kisan farmer in ${activeProfile.state}, you are 100% eligible for Maharashtra's top-up.`;
        } else if (scheme.id === 'pm-kisan') {
          matchReason = `Your farm size of ${activeProfile.farmSize} acres fits the Small & Marginal criteria (< 5 acres) perfectly.`;
        } else if (scheme.id === 'pmksy') {
          matchReason = `Drip irrigation subsidies provide 55% coverage for small farm owners with ${activeProfile.soilType} soil.`;
        } else {
          matchReason = `Matches your crop profile (${activeProfile.crops}) and water availability (${activeProfile.waterSource}).`;
        }

        return { ...scheme, matchScore: score, matchReason };
      }).sort((a, b) => b.matchScore - a.matchScore);

      const top = matched[0];
      const timestamp = new Date().toISOString();

      localStorage.setItem('government_schemes_recommendation', JSON.stringify({
        matchedSchemes: matched.slice(0, 3),
        aiProfile: activeProfile,
        fetchedAt: timestamp
      }));

      setRecommendedScheme({
        name: top.name,
        description: top.matchReason || top.shortDescription,
        fetchedAt: timestamp
      });
      setRefreshingScheme(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Namaskar! {displayName}</h1>
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm sm:text-base">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {currentDate}</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {liveLocation.label}</span>
          </div>
        </div>
        <Link to="/recommendation" className="relative z-10 bg-white text-[#2E7D32] px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
          <Sprout className="w-5 h-5" /> New Recommendation
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - 2 spans */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top Row: Weather & Farm Health */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <WeatherCard
              district={weatherLocation?.district}
              state={weatherLocation?.state}
            />
            <DashboardStats />
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link to="/recommendation" className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-green-50 border border-transparent hover:border-green-100 transition-colors group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <Sprout className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Generate<br />Recommendation</span>
              </Link>
              <Link to="/schemes" className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-colors group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <Landmark className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Government<br />Schemes</span>
              </Link>
              <Link to="/history" className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-orange-50 border border-transparent hover:border-orange-100 transition-colors group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <History className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Recommendation<br />History</span>
              </Link>
              <Link to="/analytics" className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-purple-50 border border-transparent hover:border-purple-100 transition-colors group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Farm<br />Analytics</span>
              </Link>
            </div>
          </div>

          {/* Recent Activity / Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RecentRecommendationCard />

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-800">Recommended Scheme</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2 py-1 bg-green-50 text-green-600 rounded-full">
                    {recommendedScheme.fetchedAt 
                      ? `Last Updated: ${new Date(recommendedScheme.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                      : "Live"}
                  </span>
                  <button
                    onClick={handleRefreshScheme}
                    disabled={refreshingScheme}
                    className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                    title="Refresh scheme recommendation"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshingScheme ? "animate-spin text-blue-500" : ""}`} />
                  </button>
                  <Link to="/schemes" className="text-sm text-blue-600 hover:text-blue-700 font-medium ml-1">View All</Link>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{recommendedScheme.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{recommendedScheme.description}</p>
                  <Link to="/schemes" className="text-xs font-medium text-blue-600 flex items-center hover:underline">Check Eligibility <ArrowUpRight className="w-3 h-3 ml-1" /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - 1 span */}
        <div className="space-y-6">
          
          {/* AI Agent Status */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#2E7D32]" /> AI Agent Status
            </h2>
            <div className="space-y-3">
              {[
                { name: 'Crop Recommender' },
                { name: 'Weather Forecaster' },
                { name: 'Market Analyst' },
                { name: 'Scheme Advisor' }
              ].map((agent, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-700 text-sm">{agent.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> Active
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Tip */}
          <div className="bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] rounded-2xl p-6 shadow-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-3 text-orange-600">
              <Lightbulb className="w-5 h-5" />
              <h2 className="font-bold">Today's Tip</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              "Applying neem-based organic pesticides before the upcoming humid days can significantly reduce the risk of pest infestation in your wheat crop."
            </p>
            <button className="text-sm font-semibold text-orange-700 flex items-center hover:gap-1 transition-all">
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
