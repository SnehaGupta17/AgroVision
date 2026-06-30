import axios from "axios";

const cache = new Map();
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

const CACHEABLE_ROUTES = [
  "/weather/analyze",
  "/market/analyze",
  "/history",
  "/history/latest",
  "/profile",
  "/profile/stats",
  "/sustainability/analyze"
];

const api = axios.create({
    baseURL: "http://localhost:8000"
});

api.interceptors.request.use((config) => {
  const isCacheable = (config.method === "get" && CACHEABLE_ROUTES.some(r => config.url?.startsWith(r))) ||
                      (config.method === "post" && config.url?.includes("/sustainability/analyze"));

  if (isCacheable && !config.bypassCache) {
    const cacheKey = JSON.stringify({
      url: config.url,
      params: config.params,
      data: config.data
    });

    const cachedEntry = cache.get(cacheKey);
    if (cachedEntry) {
      const age = Date.now() - cachedEntry.timestamp;
      if (age < CACHE_TTL) {
        config.adapter = () => {
          return Promise.resolve({
            data: cachedEntry.data,
            status: 200,
            statusText: "OK",
            headers: {},
            config,
            request: {}
          });
        };
      } else {
        cache.delete(cacheKey);
      }
    }
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use((response) => {
  const config = response.config;
  const isCacheable = (config.method === "get" && CACHEABLE_ROUTES.some(r => config.url?.startsWith(r))) ||
                      (config.method === "post" && config.url?.includes("/sustainability/analyze"));

  if (isCacheable && response.status === 200) {
    const cacheKey = JSON.stringify({
      url: config.url,
      params: config.params,
      data: config.data
    });
    cache.set(cacheKey, {
      data: response.data,
      timestamp: Date.now()
    });
  }

  return response;
}, (error) => {
  return Promise.reject(error);
});

export const clearApiCache = () => {
  cache.clear();
};

export default api;
