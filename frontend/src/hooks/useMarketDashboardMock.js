import { useEffect, useState } from "react";

const MOCK_MARKET_DASHBOARD = {
  commodities: [
    {
      id: "soybean",
      name: "Soybean",
      modalPrice: 5820,
      priceChange: 180,
      trend: "up"
    },
    {
      id: "wheat",
      name: "Wheat",
      modalPrice: 2680,
      priceChange: -45,
      trend: "down"
    },
    {
      id: "maize",
      name: "Maize",
      modalPrice: 2310,
      priceChange: 25,
      trend: "stable"
    },
    {
      id: "cotton",
      name: "Cotton",
      modalPrice: 7240,
      priceChange: 210,
      trend: "up"
    }
  ],
  insights: [
    "Soybean demand is strengthening across export-focused mandis this week.",
    "Cotton prices remain firm due to lower arrivals from nearby districts.",
    "Wheat trading is stable, but margins may compress if arrivals increase next week."
  ],
  lastUpdated: "Updated 18 minutes ago",
  nearbyMarkets: [
    {
      id: "khanna",
      commodities: ["Wheat", "Paddy", "Maize"],
      distance: "18 km",
      name: "Khanna Mandi",
      status: "High Demand"
    },
    {
      id: "samrala",
      commodities: ["Soybean", "Mustard"],
      distance: "26 km",
      name: "Samrala Market Yard",
      status: "Steady"
    },
    {
      id: "doraha",
      commodities: ["Cotton", "Vegetables"],
      distance: "32 km",
      name: "Doraha Agri Market",
      status: "Growing"
    }
  ],
  priceTable: [
    {
      commodity: "Soybean",
      market: "Ludhiana",
      maxPrice: 5960,
      minPrice: 5640,
      modalPrice: 5820,
      arrivals: "420 qtl"
    },
    {
      commodity: "Wheat",
      market: "Khanna",
      maxPrice: 2745,
      minPrice: 2610,
      modalPrice: 2680,
      arrivals: "860 qtl"
    },
    {
      commodity: "Maize",
      market: "Samrala",
      maxPrice: 2370,
      minPrice: 2250,
      modalPrice: 2310,
      arrivals: "390 qtl"
    },
    {
      commodity: "Cotton",
      market: "Moga",
      maxPrice: 7410,
      minPrice: 7090,
      modalPrice: 7240,
      arrivals: "210 qtl"
    },
    {
      commodity: "Mustard",
      market: "Patiala",
      maxPrice: 5980,
      minPrice: 5750,
      modalPrice: 5895,
      arrivals: "275 qtl"
    }
  ],
  topPerformers: [
    {
      id: "cotton",
      markets: 9,
      momentum: 94,
      name: "Cotton",
      weeklyGrowth: "+8.4%"
    },
    {
      id: "soybean",
      markets: 11,
      momentum: 88,
      name: "Soybean",
      weeklyGrowth: "+6.1%"
    },
    {
      id: "mustard",
      markets: 7,
      momentum: 81,
      name: "Mustard",
      weeklyGrowth: "+4.7%"
    }
  ],
  trendData: [
    { day: "Mon", soybean: 5610, wheat: 2640, maize: 2260, cotton: 6980 },
    { day: "Tue", soybean: 5665, wheat: 2660, maize: 2280, cotton: 7050 },
    { day: "Wed", soybean: 5710, wheat: 2675, maize: 2295, cotton: 7110 },
    { day: "Thu", soybean: 5755, wheat: 2690, maize: 2305, cotton: 7180 },
    { day: "Fri", soybean: 5795, wheat: 2685, maize: 2310, cotton: 7215 },
    { day: "Sat", soybean: 5820, wheat: 2680, maize: 2310, cotton: 7240 }
  ]
};

const hasMeaningfulData = (data) =>
  Boolean(
    data &&
      (data.commodities?.length ||
        data.priceTable?.length ||
        data.topPerformers?.length ||
        data.nearbyMarkets?.length)
  );

export const useMarketDashboardMock = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setData(MOCK_MARKET_DASHBOARD);
      setStatus("success");
    }, 900);

    return () => window.clearTimeout(timerId);
  }, []);

  return {
    data,
    isEmpty: status === "success" && !hasMeaningfulData(data),
    isError: status === "error",
    isLoading: status === "loading"
  };
};
