import { useCallback, useEffect, useState } from "react";
import { fetchLatestRecommendationHistory } from "../services/recommendationHistoryService";

const CACHE_KEY = "recent_recommendation_data";
const CACHE_EXPIRATION_MS = 30 * 60 * 1000; // 30 minutes

export const useRecentRecommendation = () => {
  const [recommendation, setRecommendation] = useState(null);
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const [empty, setEmpty] = useState(false);

  const loadRecentRecommendation = useCallback(async (bypassCache = false) => {
    setError(false);
    setEmpty(false);
    const cached = localStorage.getItem(CACHE_KEY);
    let parsedCache = null;
    let isCacheValid = false;

    if (cached) {
      try {
        parsedCache = JSON.parse(cached);
        const age = Date.now() - new Date(parsedCache.fetchedAt).getTime();
        if (age < CACHE_EXPIRATION_MS) {
          isCacheValid = true;
        }
      } catch (e) {
        localStorage.removeItem(CACHE_KEY);
      }
    }

    if (isCacheValid && !bypassCache) {
      setRecommendation(parsedCache.recommendation);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      setEmpty(parsedCache.recommendation === null);
      return;
    }

    if (parsedCache) {
      setRecommendation(parsedCache.recommendation);
      setFetchedAt(parsedCache.fetchedAt);
      setLoading(false);
      setEmpty(parsedCache.recommendation === null);
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const data = await fetchLatestRecommendationHistory({ bypassCache });
      const timestamp = new Date().toISOString();

      const cacheData = {
        recommendation: data,
        fetchedAt: timestamp
      };

      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
      setRecommendation(data);
      setFetchedAt(timestamp);
      setEmpty(false);
      setError(false);
    } catch (err) {
      if (err.response?.status === 404) {
        const timestamp = new Date().toISOString();
        localStorage.setItem(CACHE_KEY, JSON.stringify({ recommendation: null, fetchedAt: timestamp }));
        setRecommendation(null);
        setFetchedAt(timestamp);
        setEmpty(true);
        setError(false);
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadRecentRecommendation(false);
  }, [loadRecentRecommendation]);

  const refetch = useCallback(() => {
    return loadRecentRecommendation(true);
  }, [loadRecentRecommendation]);

  return {
    isEmpty: empty,
    isError: error,
    isLoading: loading,
    refreshing,
    recommendation,
    fetchedAt,
    refetch
  };
};

