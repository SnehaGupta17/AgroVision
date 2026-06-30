import { useCallback, useEffect, useState } from "react";
import { fetchMarketAnalysis } from "../services/marketService";

const CACHE_KEY = "market_data";
const CACHE_EXPIRATION_MS = 30 * 60 * 1000; // 30 minutes

const FALLBACK_MARKET_DATA = {
  market_data: [
    { state: "Maharashtra", district: "Nagpur", market: "Nagpur APMC", commodity: "Soybean", arrival_date: "22/06/2026", min_price: 5000, max_price: 6200, modal_price: 5820 },
    { state: "Punjab", district: "Amritsar", market: "Amritsar APMC", commodity: "Wheat", arrival_date: "22/06/2026", min_price: 2400, max_price: 2800, modal_price: 2680 },
    { state: "Madhya Pradesh", district: "Indore", market: "Indore APMC", commodity: "Maize", arrival_date: "22/06/2026", min_price: 2000, max_price: 2500, modal_price: 2310 },
    { state: "Gujarat", district: "Rajkot", market: "Rajkot APMC", commodity: "Cotton", arrival_date: "22/06/2026", min_price: 6800, max_price: 7600, modal_price: 7240 },
    { state: "Rajasthan", district: "Kota", market: "Kota APMC", commodity: "Garlic", arrival_date: "22/06/2026", min_price: 9000, max_price: 13000, modal_price: 11255 }
  ],
  analysis: {
    agent: "market_fallback",
    market_score: 82,
    best_crop: "Garlic",
    modal_price: 11255,
    recommendation: "Backend market service unavailable. Showing fallback mandi intelligence."
  }
};

const readCachedMarketData = () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) {
      return null;
    }

    return JSON.parse(cached);
  } catch {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
};

const writeCachedMarketData = (cacheData) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
  } catch {
    // Cache writes can fail in restricted browser modes; rendering should continue.
  }
};

export const useMarketAnalysis = () => {
  const [data, setData] = useState(null);
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadMarket = useCallback(async (bypassCache = false) => {
    setError("");
    const parsedCache = readCachedMarketData();
    const hasUsableCache = Boolean(parsedCache?.data && parsedCache?.fetchedAt);
    let isCacheValid = false;

    if (hasUsableCache) {
      const age = Date.now() - new Date(parsedCache.fetchedAt).getTime();
      if (Number.isFinite(age) && age < CACHE_EXPIRATION_MS) {
        isCacheValid = true;
      }
    }

    if (isCacheValid && !bypassCache) {
      setData(parsedCache.data);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      return;
    }

    if (hasUsableCache) {
      setData(parsedCache.data);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const responseData = await fetchMarketAnalysis({ bypassCache });
      const timestamp = new Date().toISOString();

      const cacheData = {
        data: responseData,
        fetchedAt: timestamp
      };

      writeCachedMarketData(cacheData);
      setData(responseData);
      setFetchedAt(timestamp);
      setError("");
    } catch (err) {
      const message = err.message || "Unable to fetch market intelligence.";

      if (!hasUsableCache) {
        const timestamp = new Date().toISOString();
        setData(FALLBACK_MARKET_DATA);
        setFetchedAt(timestamp);
        writeCachedMarketData({
          data: FALLBACK_MARKET_DATA,
          fetchedAt: timestamp
        });
      }

      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadMarket(false);
  }, [loadMarket]);

  const refetch = useCallback(() => {
    return loadMarket(true);
  }, [loadMarket]);

  return {
    data,
    fetchedAt,
    loading,
    refreshing,
    error,
    refetch
  };
};

