import { useCallback, useEffect, useState } from "react";

import { fetchRecommendationHistory } from "../services/recommendationHistoryService";

const buildDashboardStats = (historyRecords) => {
  const totalRecommendations = historyRecords.length;

  const confidenceValues = historyRecords
    .map((record) => Number(record.confidence))
    .filter((value) => !Number.isNaN(value));

  const averageConfidence = confidenceValues.length
    ? Math.round(
        confidenceValues.reduce((sum, value) => sum + value, 0) /
          confidenceValues.length
      )
    : 0;

  const cropCounts = historyRecords.reduce((accumulator, record) => {
    const cropName = record.recommended_crop?.trim();

    if (!cropName) {
      return accumulator;
    }

    accumulator[cropName] = (accumulator[cropName] || 0) + 1;
    return accumulator;
  }, {});

  const mostRecommendedCropEntry = Object.entries(cropCounts).sort(
    (left, right) => right[1] - left[1]
  )[0];

  const farmSizeValues = historyRecords
    .map((record) => Number(record.farm_size))
    .filter((value) => !Number.isNaN(value));

  const averageFarmSize = farmSizeValues.length
    ? (
        farmSizeValues.reduce((sum, value) => sum + value, 0) /
        farmSizeValues.length
      ).toFixed(1)
    : "0.0";

  return {
    averageConfidence,
    averageFarmSize,
    mostRecommendedCrop: mostRecommendedCropEntry?.[0] || "N/A",
    mostRecommendedCropCount: mostRecommendedCropEntry?.[1] || 0,
    totalRecommendations
  };
};

const readLocalRecommendationHistory = () => {
  try {
    const raw = localStorage.getItem("agrovision_recommendation_history");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const EMPTY_DASHBOARD_STATS = {
  averageConfidence: 0,
  averageFarmSize: "0.0",
  mostRecommendedCrop: "N/A",
  mostRecommendedCropCount: 0,
  totalRecommendations: 0
};

export const useDashboardStats = () => {
  const [stats, setStats] = useState(null);
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const loadDashboardStats = useCallback(async (bypassCache = false) => {
    setError(false);
    const cacheKey = "dashboard_stats_data";
    const cacheExpirationMs = 30 * 60 * 1000; // 30 minutes

    const cached = localStorage.getItem(cacheKey);
    let parsedCache = null;
    let isCacheValid = false;

    if (cached) {
      try {
        parsedCache = JSON.parse(cached);
        const age = Date.now() - new Date(parsedCache.fetchedAt).getTime();
        if (age < cacheExpirationMs) {
          isCacheValid = true;
        }
      } catch (e) {
        localStorage.removeItem(cacheKey);
      }
    }

    if (isCacheValid && !bypassCache) {
      setStats(parsedCache.stats);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      return;
    }

    if (parsedCache) {
      setStats(parsedCache.stats);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const historyRecords = await fetchRecommendationHistory({ bypassCache });

      if (!Array.isArray(historyRecords) || historyRecords.length === 0) {
        localStorage.setItem(cacheKey, JSON.stringify({ stats: null, fetchedAt: new Date().toISOString() }));
        setStats(null);
        setFetchedAt(new Date().toISOString());
        return;
      }

      const computedStats = buildDashboardStats(historyRecords);
      const timestamp = new Date().toISOString();

      const cacheData = {
        stats: computedStats,
        fetchedAt: timestamp
      };

      localStorage.setItem(cacheKey, JSON.stringify(cacheData));
      setStats(computedStats);
      setFetchedAt(timestamp);
      setError(false);
    } catch {
      const localRecords = readLocalRecommendationHistory();
      const timestamp = new Date().toISOString();
      const fallbackStats = localRecords.length
        ? buildDashboardStats(localRecords)
        : EMPTY_DASHBOARD_STATS;

      localStorage.setItem(cacheKey, JSON.stringify({
        stats: fallbackStats,
        fetchedAt: timestamp
      }));

      setStats(fallbackStats);
      setFetchedAt(timestamp);
      setError(false);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardStats(false);
  }, [loadDashboardStats]);

  const refetch = useCallback(() => {
    return loadDashboardStats(true);
  }, [loadDashboardStats]);

  return {
    isEmpty: !loading && stats === null,
    isError: error,
    isLoading: loading,
    refreshing,
    stats,
    fetchedAt,
    refetch
  };
};

