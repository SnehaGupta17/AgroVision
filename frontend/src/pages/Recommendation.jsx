import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CloudSun,
  TrendingUp,
  Sprout,
  BrainCircuit,
  CheckCircle2,
  Download,
  Share2,
  Activity,
  AlertTriangle,
  Lightbulb,
  MapPin,
  Droplets,
  Calendar,
  Loader2
} from 'lucide-react';

import { useCropRecommendation } from '../hooks/useCropRecommendation';
import SoilHealthCardButton from '../components/recommendation/SoilHealthCardButton';

const AGENTS = [
  { id: 'weather', name: 'Weather Agent', icon: CloudSun, description: 'Analyzing micro-climate data...' },
  { id: 'market', name: 'Market Agent', icon: TrendingUp, description: 'Evaluating price trends & demand...' },
  { id: 'sustainability', name: 'Sustainability Agent', icon: Sprout, description: 'Assessing soil health & water usage...' },
  { id: 'recommendation', name: 'Recommendation Agent', icon: BrainCircuit, description: 'Synthesizing final crop choices...' }
];

export default function Recommendation() {
  const [formData, setFormData] = useState({
    state: '',
    district: '',
    farmSize: '',
    soilType: '',
    waterAvailability: '',
    season: '',
    soilCardData: null
  });
  const [status, setStatus] = useState('idle');
  const [completedAgents, setCompletedAgents] = useState([]);
  const [activeAgentIndex, setActiveAgentIndex] = useState(0);
  const [lastInputs, setLastInputs] = useState(null);
  const { generateRecommendation, loading, recommendation } = useCropRecommendation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!loading) {
      return undefined;
    }

    setCompletedAgents([]);
    setActiveAgentIndex(0);

    const intervalId = window.setInterval(() => {
      setCompletedAgents((prev) => {
        if (prev.length >= AGENTS.length - 1) {
          return prev;
        }

        return [...prev, AGENTS[prev.length].id];
      });

      setActiveAgentIndex((prev) => Math.min(prev + 1, AGENTS.length - 1));
    }, 1200);

    return () => window.clearInterval(intervalId);
  }, [loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isSameInputs = lastInputs &&
      lastInputs.state === formData.state &&
      lastInputs.district === formData.district &&
      lastInputs.farmSize === formData.farmSize &&
      lastInputs.soilType === formData.soilType &&
      lastInputs.waterAvailability === formData.waterAvailability &&
      lastInputs.season === formData.season &&
      JSON.stringify(lastInputs.soilCardData || null) === JSON.stringify(formData.soilCardData || null);

    setStatus('processing');

    try {
      const forceRegenerate = !!isSameInputs;
      await generateRecommendation(formData, forceRegenerate);
      setCompletedAgents(AGENTS.map((agent) => agent.id));
      setActiveAgentIndex(AGENTS.length - 1);
      setStatus('complete');
      setLastInputs(formData);
    } catch {
      setStatus('idle');
      setCompletedAgents([]);
      setActiveAgentIndex(0);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Crop Recommendation</h1>
        <p className="text-gray-500 mt-1">Get AI-driven crop suggestions based on your farm's unique profile.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" /> Farm Details
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <select name="state" required className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" onChange={handleChange} value={formData.state}>
                <option value="">Select State</option>
                <option value="punjab">Punjab</option>
                <option value="haryana">Haryana</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="gujarat">Gujarat</option>
                <option value="karnataka">Karnataka</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
              <input type="text" name="district" required className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" placeholder="Enter District" onChange={handleChange} value={formData.district} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Farm Size (Acres)</label>
              <input type="number" name="farmSize" required min="0.1" step="0.1" className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" placeholder="e.g., 5" onChange={handleChange} value={formData.farmSize} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Sprout className="w-4 h-4 text-green-600" /> Soil Type
              </label>
              <select name="soilType" required className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" onChange={handleChange} value={formData.soilType}>
                <option value="">Select Soil Type</option>
                <option value="alluvial">Alluvial</option>
                <option value="black">Black</option>
                <option value="red">Red</option>
                <option value="laterite">Laterite</option>
                <option value="loamy">Loamy</option>
                <option value="sandy-loam">Sandy Loam</option>
              </select>
            </div>

            <div className="space-y-2">
              <SoilHealthCardButton
                currentLocation={{
                  district: formData.district,
                  state: formData.state
                }}
                onApply={({ values, extracted, analysis, soilType }) => {
                  setFormData((prev) => ({
                    ...prev,
                    soilType: soilType || prev.soilType,
                    soilCardData: {
                      values,
                      extracted,
                      analysis
                    }
                  }));
                }}
              />
              {formData.soilCardData && (
                <div className="rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-xs text-green-800">
                  Soil card attached: N {formData.soilCardData.values.N}, P {formData.soilCardData.values.P}, K {formData.soilCardData.values.K}, pH {formData.soilCardData.values.ph}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Droplets className="w-4 h-4 text-blue-500" /> Water Availability
              </label>
              <select name="waterAvailability" required className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" onChange={handleChange} value={formData.waterAvailability}>
                <option value="">Select Water Source</option>
                <option value="rainfed">Rainfed</option>
                <option value="canal">Canal Irrigation</option>
                <option value="borewell">Borewell</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Calendar className="w-4 h-4 text-orange-500" /> Season (Optional)
              </label>
              <select name="season" className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 p-2 border" onChange={handleChange} value={formData.season}>
                <option value="">Any Season</option>
                <option value="kharif">Kharif (Monsoon)</option>
                <option value="rabi">Rabi (Winter)</option>
                <option value="zaid">Zaid (Summer)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-green-600 text-white py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
              ) : recommendation ? (
                <><BrainCircuit className="w-5 h-5" /> Generate Again</>
              ) : (
                <><BrainCircuit className="w-5 h-5" /> Generate Recommendation</>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 flex flex-col h-full min-h-[600px]">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
                  <Sprout className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to grow better?</h3>
                <p className="text-gray-500 max-w-md">Fill out your farm details on the left and our multi-agent AI system will analyze weather, market trends, and sustainability factors to give you the perfect crop recommendations.</p>
              </motion.div>
            )}

            {status === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col justify-center items-center"
              >
                <div className="w-full max-w-md space-y-6">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold text-gray-800">AI Agents Processing</h3>
                    <p className="text-gray-500 text-sm mt-1">Analyzing millions of data points for your farm...</p>
                  </div>

                  <div className="space-y-4">
                    {AGENTS.map((agent, index) => {
                      const isComplete = completedAgents.includes(agent.id);
                      const isProcessing = !isComplete && activeAgentIndex === index;

                      return (
                        <div key={agent.id} className={`flex items-center p-4 rounded-lg border transition-all duration-300 ${isComplete ? 'bg-green-50 border-green-200' : isProcessing ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
                          <div className={`p-2 rounded-full mr-4 ${isComplete ? 'bg-green-100 text-green-600' : isProcessing ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                            <agent.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{agent.name}</h4>
                            <p className="text-xs text-gray-500">{isComplete ? 'Analysis complete' : isProcessing ? agent.description : 'Waiting to start...'}</p>
                          </div>
                          <div>
                            {isComplete ? (
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : isProcessing ? (
                              <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {status === 'complete' && recommendation && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 flex items-center justify-center bg-green-50 rounded-full border-4 border-green-500">
                      <span className="text-xl font-bold text-green-700">{recommendation.score}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Farm Health Score</h3>
                      <p className="text-sm text-gray-500">{recommendation.scoreLabel}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                      <Share2 className="w-4 h-4" /> Share
                    </button>
                    <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      <Download className="w-4 h-4" /> PDF Report
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" /> Top Recommended Crops
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendation.crops.length > 0 ? (
                      recommendation.crops.map((crop, idx) => (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          key={crop.id || idx}
                          className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow relative overflow-hidden"
                        >
                          {idx === 0 && (
                            <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
                              Best Match
                            </div>
                          )}
                          <h4 className="text-xl font-bold text-gray-900">{crop.name}</h4>
                          <div className="mt-4 space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-500">Confidence</span>
                              <span className="font-semibold text-green-600">{crop.confidence}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${crop.confidence}%` }}></div>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t mt-2">
                              <span className="text-gray-500">Expected Profit</span>
                              <span className="font-medium">{crop.profitability}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-500">Risk Level</span>
                              <span className={`font-medium ${crop.risk === 'Low' ? 'text-green-600' : crop.risk === 'Medium' ? 'text-orange-500' : 'text-red-500'}`}>
                                {crop.risk}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="md:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-sm text-gray-500">
                        The recommendation service responded, but it did not include crop card details.
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-md font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> Why these recommendations?
                    </h3>
                    <ul className="space-y-3">
                      {recommendation.reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="mt-1 w-1.5 h-1.5 bg-green-500 rounded-full shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-md font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-500" /> Potential Risks
                    </h3>
                    <ul className="space-y-3">
                      {recommendation.risks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="mt-1 w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
                  <h3 className="text-md font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" /> Expert Advice
                  </h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {recommendation.advice}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
