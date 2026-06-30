import { useEffect, useState } from "react";

const MOCK_WEATHER_DASHBOARD = {
  advisory:
    "Heavy rainfall expected tomorrow. Avoid pesticide spraying and postpone fertilizer application until the soil drains properly.",
  alerts: [
    {
      id: "rain-alert",
      severity: "high",
      title: "Heavy Rain Warning",
      description:
        "Expected rainfall may waterlog low-lying fields over the next 24 hours."
    },
    {
      id: "wind-alert",
      severity: "medium",
      title: "Strong Wind Advisory",
      description:
        "Secure young plants and temporary structures before evening gusts arrive."
    }
  ],
  current: {
    humidity: 68,
    rainProbability: 78,
    riskLevel: "Medium",
    temperature: 29,
    weatherScore: 82,
    windSpeed: 14
  },
  forecast: [
    { day: "Mon", condition: "rain", high: 30, low: 24, rainProbability: 72 },
    { day: "Tue", condition: "storm", high: 28, low: 23, rainProbability: 84 },
    { day: "Wed", condition: "cloud", high: 27, low: 22, rainProbability: 56 },
    { day: "Thu", condition: "sun-cloud", high: 31, low: 24, rainProbability: 34 },
    { day: "Fri", condition: "sun", high: 33, low: 25, rainProbability: 18 },
    { day: "Sat", condition: "sun-cloud", high: 32, low: 25, rainProbability: 22 },
    { day: "Sun", condition: "rain", high: 29, low: 23, rainProbability: 66 }
  ],
  lastUpdated: "Updated 12 minutes ago"
};

export const useWeatherDashboardMock = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setData(MOCK_WEATHER_DASHBOARD);
      setStatus("success");
    }, 900);

    return () => window.clearTimeout(timerId);
  }, []);

  return {
    data,
    isEmpty: status === "success" && (!data || data.forecast?.length === 0),
    isError: status === "error",
    isLoading: status === "loading"
  };
};
