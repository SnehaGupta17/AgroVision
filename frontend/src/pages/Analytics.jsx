import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  TrendingUp,
  Percent,
  Sprout,
  Calendar,
  Download,
  Database,
  Layers,
  Droplets,
  ArrowUpRight,
  RefreshCw,
  FileText,
  AlertCircle
} from 'lucide-react';
import { StatCardSkeleton, ChartSkeleton, TableSkeleton } from '../components/common/Skeleton';
import { fetchRecommendationHistory } from '../services/recommendationHistoryService';

// ----------------------------------------------------
// DUMMY RECOMMENDATION HISTORY DATABASE (25 RECORDS)
// ----------------------------------------------------
const MOCK_ANALYTICS_RECORDS = [
  { id: 1, date: "2024-06-20", recommended_crop: "Sugarcane", confidence: 94, farm_size: 4.5, state: "Maharashtra", district: "Pune", soil_type: "Black", water_availability: "Borewell", expected_profitability: "High" },
  { id: 2, date: "2024-06-18", recommended_crop: "Cotton", confidence: 87, farm_size: 3.2, state: "Gujarat", district: "Surat", soil_type: "Black", water_availability: "Canal", expected_profitability: "Medium" },
  { id: 3, date: "2024-06-15", recommended_crop: "Wheat", confidence: 91, farm_size: 5.0, state: "Punjab", district: "Ludhiana", soil_type: "Alluvial", water_availability: "Canal", expected_profitability: "High" },
  { id: 4, date: "2024-06-10", recommended_crop: "Rice", confidence: 85, farm_size: 2.5, state: "Karnataka", district: "Mandya", soil_type: "Red", water_availability: "Canal", expected_profitability: "High" },
  { id: 5, date: "2024-06-05", recommended_crop: "Maize", confidence: 78, farm_size: 1.8, state: "Maharashtra", district: "Satara", soil_type: "Black", water_availability: "Rainfed", expected_profitability: "Medium" },
  { id: 6, date: "2024-05-28", recommended_crop: "Wheat", confidence: 93, farm_size: 6.2, state: "Haryana", district: "Karnal", soil_type: "Alluvial", water_availability: "Borewell", expected_profitability: "High" },
  { id: 7, date: "2024-05-24", recommended_crop: "Sugarcane", confidence: 96, farm_size: 8.0, state: "Maharashtra", district: "Kolhapur", soil_type: "Black", water_availability: "Canal", expected_profitability: "High" },
  { id: 8, date: "2024-05-18", recommended_crop: "Groundnut", confidence: 82, farm_size: 3.0, state: "Gujarat", district: "Rajkot", soil_type: "Red", water_availability: "Rainfed", expected_profitability: "Medium" },
  { id: 9, date: "2024-05-12", recommended_crop: "Soybean", confidence: 89, farm_size: 4.0, state: "Maharashtra", district: "Nagpur", soil_type: "Black", water_availability: "Borewell", expected_profitability: "Medium" },
  { id: 10, date: "2024-05-02", recommended_crop: "Cotton", confidence: 84, farm_size: 2.2, state: "Gujarat", district: "Mehsana", soil_type: "Black", water_availability: "Borewell", expected_profitability: "Medium" },
  { id: 11, date: "2024-04-26", recommended_crop: "Rice", confidence: 88, farm_size: 5.5, state: "Punjab", district: "Patiala", soil_type: "Alluvial", water_availability: "Canal", expected_profitability: "High" },
  { id: 12, date: "2024-04-20", recommended_crop: "Sugarcane", confidence: 90, farm_size: 3.5, state: "Karnataka", district: "Belagavi", soil_type: "Black", water_availability: "Canal", expected_profitability: "High" },
  { id: 13, date: "2024-04-14", recommended_crop: "Maize", confidence: 76, farm_size: 1.5, state: "Karnataka", district: "Hassan", soil_type: "Red", water_availability: "Rainfed", expected_profitability: "Low" },
  { id: 14, date: "2024-04-05", recommended_crop: "Wheat", confidence: 92, farm_size: 4.5, state: "Punjab", district: "Amritsar", soil_type: "Alluvial", water_availability: "Borewell", expected_profitability: "High" },
  { id: 15, date: "2024-03-28", recommended_crop: "Cotton", confidence: 86, farm_size: 3.0, state: "Maharashtra", district: "Akola", soil_type: "Black", water_availability: "Rainfed", expected_profitability: "Medium" },
  { id: 16, date: "2024-03-18", recommended_crop: "Sugarcane", confidence: 92, farm_size: 6.0, state: "Maharashtra", district: "Pune", soil_type: "Black", water_availability: "Borewell", expected_profitability: "High" },
  { id: 17, date: "2024-03-10", recommended_crop: "Soybean", confidence: 83, farm_size: 3.8, state: "Maharashtra", district: "Latur", soil_type: "Laterite", water_availability: "Borewell", expected_profitability: "Medium" },
  { id: 18, date: "2024-02-25", recommended_crop: "Wheat", confidence: 89, farm_size: 5.0, state: "Haryana", district: "Rohtak", soil_type: "Alluvial", water_availability: "Canal", expected_profitability: "High" },
  { id: 19, date: "2024-02-15", recommended_crop: "Groundnut", confidence: 79, farm_size: 2.8, state: "Karnataka", district: "Tumakuru", soil_type: "Red", water_availability: "Rainfed", expected_profitability: "Medium" },
  { id: 20, date: "2024-02-05", recommended_crop: "Rice", confidence: 82, farm_size: 3.2, state: "Karnataka", district: "Shimoga", soil_type: "Laterite", water_availability: "Canal", expected_profitability: "High" },
  { id: 21, date: "2024-01-28", recommended_crop: "Sugarcane", confidence: 91, farm_size: 4.8, state: "Maharashtra", district: "Sangli", soil_type: "Black", water_availability: "Borewell", expected_profitability: "High" },
  { id: 22, date: "2024-01-20", recommended_crop: "Maize", confidence: 74, farm_size: 2.0, state: "Gujarat", district: "Anand", soil_type: "Alluvial", water_availability: "Rainfed", expected_profitability: "Low" },
  { id: 23, date: "2024-01-12", recommended_crop: "Soybean", confidence: 85, farm_size: 4.5, state: "Maharashtra", district: "Amravati", soil_type: "Black", water_availability: "Borewell", expected_profitability: "Medium" },
  { id: 24, date: "2024-01-08", recommended_crop: "Cotton", confidence: 81, farm_size: 3.5, state: "Gujarat", district: "Amreli", soil_type: "Black", water_availability: "Borewell", expected_profitability: "Medium" },
  { id: 25, date: "2024-01-02", recommended_crop: "Wheat", confidence: 94, farm_size: 5.5, state: "Punjab", district: "Jalandhar", soil_type: "Alluvial", water_availability: "Canal", expected_profitability: "High" }
];

// Harmonious Green theme colors for charts
const COLORS = [
  '#2E7D32', // Emerald Forest (Primary)
  '#4CAF50', // Mint Green
  '#81C784', // Pastel Green
  '#1B5E20', // Dark Moss
  '#A5D6A7', // Soft Sage
  '#C8E6C9'  // Light Aloe
];

const SECONDARY_COLORS = {
  blue: '#0288D1',
  lightBlue: '#29B6F6',
  orange: '#EF6C00',
  lightOrange: '#FFA726',
  purple: '#7B1FA2',
  grey: '#78909C'
};

const formatAnalyticsRecord = (record) => {
  const parsedDate = record.created_at ? new Date(record.created_at) : null;
  const hasValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());

  return {
    ...record,
    confidence: Number(record.confidence) || 0,
    farm_size: Number(record.farm_size) || 0,
    date: hasValidDate ? parsedDate.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  };
};

export default function Analytics() {
  const [dashboardState, setDashboardState] = useState('loading'); // 'loaded', 'loading', 'empty'
  const [selectedCropFilter, setSelectedCropFilter] = useState('All');
  const [records, setRecords] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const loadAnalytics = async () => {
      setDashboardState('loading');
      try {
        const data = await fetchRecommendationHistory();
        if (isMounted) {
          if (data && data.length > 0) {
            const formatted = data.map(formatAnalyticsRecord);
            setRecords(formatted);
            setDashboardState('loaded');
          } else {
            setRecords([]);
            setDashboardState('empty');
          }
        }
      } catch (err) {
        console.error("Failed to load analytics dynamically:", err);
        if (isMounted) {
          setRecords([]);
          setDashboardState('empty');
        }
      }
    };
    loadAnalytics();
    return () => {
      isMounted = false;
    };
  }, []);

  const setPageStateForDemo = (id) => {
    setDashboardState(id);
    setSelectedCropFilter('All');

    if (id === 'loaded') {
      setRecords(MOCK_ANALYTICS_RECORDS);
    }

    if (id === 'empty') {
      setRecords([]);
    }
  };

  // Filter crops if user chooses to narrow down data
  const processedRecords = useMemo(() => {
    if (dashboardState === 'empty') return [];
    if (selectedCropFilter === 'All') return records;
    return records.filter(r => r.recommended_crop === selectedCropFilter);
  }, [selectedCropFilter, dashboardState, records]);

  // Available crops for dropdown
  const cropList = useMemo(() => {
    const crops = new Set(records.map(r => r.recommended_crop).filter(Boolean));
    return ['All', ...Array.from(crops)];
  }, [records]);

  // ----------------------------------------------------
  // COMPUTED STATISTICS (SUMMARY CARDS)
  // ----------------------------------------------------
  const stats = useMemo(() => {
    if (processedRecords.length === 0) {
      return {
        total: 0,
        avgConfidence: 0,
        mostRecommended: 'N/A',
        avgFarmSize: '0.0'
      };
    }

    const total = processedRecords.length;
    
    // Average confidence
    const sumConfidence = processedRecords.reduce((sum, r) => sum + r.confidence, 0);
    const avgConfidence = Math.round(sumConfidence / total);

    // Average farm size
    const sumFarmSize = processedRecords.reduce((sum, r) => sum + r.farm_size, 0);
    const avgFarmSize = (sumFarmSize / total).toFixed(1);

    // Most recommended crop calculation
    const counts = {};
    processedRecords.forEach(r => {
      counts[r.recommended_crop] = (counts[r.recommended_crop] || 0) + 1;
    });
    const sortedCrops = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const mostRecommended = sortedCrops[0] ? `${sortedCrops[0][0]} (${sortedCrops[0][1]}x)` : 'N/A';

    return {
      total,
      avgConfidence,
      mostRecommended,
      avgFarmSize
    };
  }, [processedRecords]);

  // ----------------------------------------------------
  // CHART DATA COMPILATION
  // ----------------------------------------------------
  
  // 1. Recommendations by Month
  const recommendationsByMonthData = useMemo(() => {
    const monthsOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const counts = { Jan: 0, Feb: 0, Mar: 0, Apr: 0, May: 0, Jun: 0 };
    
    processedRecords.forEach(r => {
      const monthIndex = new Date(r.date).getMonth(); // 0-based
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const monthName = monthNames[monthIndex];
      if (counts[monthName] !== undefined) {
        counts[monthName]++;
      }
    });

    return monthsOrder.map(month => ({
      name: month,
      Recommendations: counts[month]
    }));
  }, [processedRecords]);

  // 2. Crop Distribution
  const cropDistributionData = useMemo(() => {
    const counts = {};
    processedRecords.forEach(r => {
      counts[r.recommended_crop] = (counts[r.recommended_crop] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [processedRecords]);

  // 3. Confidence Distribution
  const confidenceDistributionData = useMemo(() => {
    const bands = {
      "90-100%": 0,
      "80-89%": 0,
      "70-79%": 0,
      "<70%": 0
    };

    processedRecords.forEach(r => {
      if (r.confidence >= 90) bands["90-100%"]++;
      else if (r.confidence >= 80) bands["80-89%"]++;
      else if (r.confidence >= 70) bands["70-79%"]++;
      else bands["<70%"]++;
    });

    return Object.entries(bands).map(([range, count]) => ({
      range,
      Count: count
    }));
  }, [processedRecords]);

  // 4. Soil Type Distribution
  const soilDistributionData = useMemo(() => {
    const counts = {};
    processedRecords.forEach(r => {
      counts[r.soil_type] = (counts[r.soil_type] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [processedRecords]);

  // 5. Water Availability Distribution
  const waterDistributionData = useMemo(() => {
    const counts = {};
    processedRecords.forEach(r => {
      counts[r.water_availability] = (counts[r.water_availability] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [processedRecords]);

  return (
    <div className="max-w-7xl mx-auto p-1 md:p-2 space-y-6 pb-12">
      
      {/* Header and Controller */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
            📊 Farm Analytics
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Detailed performance charts, historical metrics, and data summaries of AI recommendation runs.
          </p>
        </div>

        {/* Demo Controller Toggles */}
        <div className="flex flex-wrap items-center gap-3 bg-white px-3.5 py-1.5 rounded-xl border border-gray-100 shadow-sm self-stretch md:self-auto justify-between">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Demo States:</span>
          <div className="flex gap-1.5">
            {[
              { id: 'loaded', label: 'Default' },
              { id: 'loading', label: 'Loading' },
              { id: 'empty', label: 'Empty' }
            ].map(state => (
              <button
                key={state.id}
                onClick={() => setPageStateForDemo(state.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${dashboardState === state.id ? 'bg-green-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
              >
                {state.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------
          SUMMARY STATISTICS SECTION
          ---------------------------------------------------- */}
      {dashboardState === 'loading' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(idx => (
            <StatCardSkeleton key={idx} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Recommendations Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Total Reports</span>
              <span className="text-3xl font-extrabold text-gray-800 block">{stats.total}</span>
              <p className="text-[10px] text-gray-400">Total recommendation passes</p>
            </div>
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shrink-0">
              <Database className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Average Confidence Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Avg Confidence</span>
              <span className="text-3xl font-extrabold text-gray-800 block">
                {stats.avgConfidence > 0 ? `${stats.avgConfidence}%` : '0%'}
              </span>
              <div className="flex items-center gap-1 text-[10px] text-green-600 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> High match quality
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <Percent className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Most Recommended Crop Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Top Suggested Crop</span>
              <span className="text-xl sm:text-2xl font-extrabold text-gray-800 block truncate max-w-[160px]" title={stats.mostRecommended}>
                {stats.mostRecommended}
              </span>
              <p className="text-[10px] text-gray-400">Based on historical metrics</p>
            </div>
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <Sprout className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Average Farm Size Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Avg Farm Size</span>
              <span className="text-3xl font-extrabold text-gray-800 block">{stats.avgFarmSize} Ac</span>
              <p className="text-[10px] text-gray-400">Per recommendation request</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
              <Layers className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      )}

      {/* Filter by Crop Dropdown (Only shown in loaded state when records exist) */}
      {dashboardState === 'loaded' && (
        <div className="flex gap-2 items-center text-sm text-gray-500 bg-white p-3 rounded-xl border border-gray-100 shadow-sm w-fit self-start">
          <span className="font-semibold text-gray-700">Filter Analytics by Crop:</span>
          <select
            value={selectedCropFilter}
            onChange={(e) => setSelectedCropFilter(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none text-xs font-bold text-green-700 cursor-pointer"
          >
            {cropList.map(crop => (
              <option key={crop} value={crop}>{crop}</option>
            ))}
          </select>
        </div>
      )}

      {/* ----------------------------------------------------
          CHARTS SECTION (GRID)
          ---------------------------------------------------- */}
      {dashboardState === 'loading' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      ) : dashboardState === 'empty' ? (
        // Empty State Block
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm flex flex-col items-center justify-center min-h-[400px]"
        >
          <div className="w-20 h-20 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mb-5">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No Analytics Data Available</h3>
          <p className="text-gray-500 max-w-md text-sm mb-6">
            There is currently no recommendation history logs to analyze. Go to the Crop Recommendation page and submit farm profiles to populate the reports!
          </p>
          <button
            onClick={() => setPageStateForDemo('loaded')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm flex items-center gap-2"
          >
            Load Simulated Data
          </button>
        </motion.div>
      ) : (
        // Populated Charts
        <div className="space-y-6">
          
          {/* Row 1: Line Chart & Pie Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Recommendations by Month (AreaChart) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-bold text-gray-850 text-base">Recommendations trend</h3>
                <p className="text-[11px] text-gray-400">Total requests generated monthly (Jan - Jun)</p>
              </div>
              
              <div className="h-[280px] w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={recommendationsByMonthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#2E7D32" stopOpacity={0.01}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#9CA3AF" />
                    <YAxis tickLine={false} axisLine={false} stroke="#9CA3AF" allowDecimals={false} />
                    <Tooltip contentStyle={{ background: '#FFF', border: '1px solid #E5E7EB', borderRadius: '10px', fontSize: '11px' }} />
                    <Area type="monotone" dataKey="Recommendations" stroke="#2E7D32" strokeWidth={2.5} fillOpacity={1} fill="url(#colorGreen)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Crop Distribution (Pie Chart) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-bold text-gray-850 text-base">Crop Suggestion Share</h3>
                <p className="text-[11px] text-gray-400">Percentage distribution of recommended crops</p>
              </div>

              <div className="h-[280px] w-full text-xs flex flex-col justify-center">
                {cropDistributionData.length === 0 ? (
                  <div className="text-center text-gray-400">No data</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={cropDistributionData}
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {cropDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} formatter={(val) => [`${val} Recs`, 'Count']} />
                      <Legend 
                        layout="horizontal" 
                        verticalAlign="bottom" 
                        align="center"
                        iconSize={8}
                        iconType="circle"
                        wrapperStyle={{ fontSize: '10px', pt: 10 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

          </div>

          {/* Row 2: Confidence distribution, Soil distribution, Water distribution */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Confidence distribution (BarChart) */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Confidence Ranges</h3>
                <p className="text-[10px] text-gray-400">Occurrences categorized by confidence bands</p>
              </div>
              
              <div className="h-[220px] w-full text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={confidenceDistributionData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F9FAFB" />
                    <XAxis dataKey="range" tickLine={false} axisLine={false} stroke="#9CA3AF" />
                    <YAxis tickLine={false} axisLine={false} stroke="#9CA3AF" allowDecimals={false} />
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                    <Bar dataKey="Count" fill="#4CAF50" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Soil type distribution (Doughnut Chart) */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Soil Profiling</h3>
                <p className="text-[10px] text-gray-400">Total matches according to soil textures</p>
              </div>

              <div className="h-[220px] w-full text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={soilDistributionData}
                      cx="50%"
                      cy="45%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {soilDistributionData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={
                            entry.name.toLowerCase() === 'black' ? '#1E1E1E' :
                            entry.name.toLowerCase() === 'alluvial' ? '#8D6E63' :
                            entry.name.toLowerCase() === 'red' ? '#E53935' : '#D4E157'
                          } 
                        />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                    <Legend 
                      layout="horizontal" 
                      verticalAlign="bottom" 
                      align="center"
                      iconSize={6}
                      iconType="circle"
                      wrapperStyle={{ fontSize: '9px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Water availability distribution (Bar Chart) */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Water Resources</h3>
                <p className="text-[10px] text-gray-400">Farm counts divided by water source types</p>
              </div>

              <div className="h-[220px] w-full text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={waterDistributionData} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F9FAFB" />
                    <XAxis type="number" tickLine={false} axisLine={false} stroke="#9CA3AF" allowDecimals={false} />
                    <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} stroke="#9CA3AF" />
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                    <Bar dataKey="value" fill="#0288D1" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ----------------------------------------------------
          RECENT ACTIVITY TABLE SECTION
          ---------------------------------------------------- */}
      {dashboardState === 'loading' ? (
        <TableSkeleton rows={6} />
      ) : dashboardState === 'empty' ? null : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
        >
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="font-bold text-gray-850 text-base">Recommendation Logs</h3>
              <p className="text-[11px] text-gray-400">Audit trail of all recommendation runs</p>
            </div>
            <button
              onClick={() => {
                // Mock Excel download trigger
                alert("Downloading CSV spreadsheet...");
              }}
              className="px-3.5 py-2 rounded-xl border border-gray-200 text-gray-650 hover:bg-gray-50 hover:border-gray-300 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export Logs
            </button>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-150 text-gray-500 font-bold">
                  <th className="py-3 px-5">Date</th>
                  <th className="py-3 px-5">Recommended Crop</th>
                  <th className="py-3 px-5">Confidence</th>
                  <th className="py-3 px-5">State & District</th>
                  <th className="py-3 px-5">Farm Size</th>
                  <th className="py-3 px-5">Soil & Water</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-650 font-medium">
                {processedRecords.slice(0, 8).map(record => (
                  <tr key={record.id} className="hover:bg-green-50/10 transition-colors">
                    <td className="py-3 px-5 text-gray-400 font-semibold whitespace-nowrap">
                      {new Date(record.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3 px-5 whitespace-nowrap">
                      <span className="font-bold text-gray-800">{record.recommended_crop}</span>
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-green-700">{record.confidence}%</span>
                        <div className="w-12 bg-gray-100 rounded-full h-1">
                          <div className="bg-green-500 h-1 rounded-full" style={{ width: `${record.confidence}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-5 whitespace-nowrap">
                      {record.district}, {record.state}
                    </td>
                    <td className="py-3 px-5">
                      {record.farm_size} Acres
                    </td>
                    <td className="py-3 px-5 text-gray-500 whitespace-nowrap">
                      {record.soil_type} • {record.water_availability}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <button
                        onClick={() => {
                          alert(`Report Summary #${record.id}\nCrop: ${record.recommended_crop}\nConfidence: ${record.confidence}%\nLocation: ${record.district}, ${record.state}\nSoil Type: ${record.soil_type}\nIrrigation: ${record.water_availability}`);
                        }}
                        className="text-green-600 hover:text-green-800 font-bold inline-flex items-center gap-0.5"
                      >
                        Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-50 bg-gray-50/50 flex justify-between items-center text-[11px] text-gray-400">
            <span>Showing top 8 most recent logs</span>
            <span className="font-semibold text-gray-500">Total: {processedRecords.length} records</span>
          </div>

        </motion.div>
      )}

    </div>
  );
}
