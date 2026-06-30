import {
  BarChart3,
  Bell,
  Bot,
  CloudSun,
  FileQuestion,
  Landmark,
  Mail,
  MessageCircle,
  Phone,
  Sprout,
  TrendingUp,
  User,
  WalletCards
} from "lucide-react";

export const SUPPORT_CATEGORIES = [
  "All",
  "Crop Recommendation",
  "Weather",
  "Market Intelligence",
  "Government Schemes",
  "Analytics",
  "Profile",
  "Notifications",
  "Account"
];

export const ISSUE_CATEGORIES = SUPPORT_CATEGORIES.filter((category) => category !== "All");

export const SUPPORT_FAQS = [
  {
    id: "crop-1",
    category: "Crop Recommendation",
    question: "How does AgroVision generate crop recommendations?",
    answer: "AgroVision combines farm profile data, soil inputs, weather signals, and recommendation history to suggest suitable crops with confidence indicators."
  },
  {
    id: "crop-2",
    category: "Crop Recommendation",
    question: "Can I update soil or farm information before a recommendation?",
    answer: "Yes. Update your farmer profile and soil details first, then generate a fresh recommendation so the model uses the latest farm context."
  },
  {
    id: "weather-1",
    category: "Weather",
    question: "Why does the weather dashboard show advisory alerts?",
    answer: "Advisory alerts highlight rain, heat, humidity, or wind conditions that may affect irrigation, spraying, harvest, and crop health decisions."
  },
  {
    id: "weather-2",
    category: "Weather",
    question: "How often should I refresh weather data?",
    answer: "Refresh before making field decisions. AgroVision caches dashboard data for performance, while the refresh action requests the latest backend analysis."
  },
  {
    id: "market-1",
    category: "Market Intelligence",
    question: "What can I do with market intelligence?",
    answer: "Use commodity trends, nearby market prices, and crop performance signals to compare selling windows and understand demand movement."
  },
  {
    id: "schemes-1",
    category: "Government Schemes",
    question: "How are eligible schemes selected?",
    answer: "Scheme matching uses your profile, location, farm information, and scheme metadata to surface relevant benefits and application paths."
  },
  {
    id: "analytics-1",
    category: "Analytics",
    question: "What does the analytics page summarize?",
    answer: "Analytics consolidates recommendation, weather, market, and farm signals into charts and summaries that help you track farm decisions over time."
  },
  {
    id: "profile-1",
    category: "Profile",
    question: "Why should I complete my farmer profile?",
    answer: "A complete profile improves recommendation quality, scheme matching, and support resolution because AgroVision can use consistent farm context."
  },
  {
    id: "notifications-1",
    category: "Notifications",
    question: "Can I control the alerts AgroVision sends?",
    answer: "Yes. Open Settings to choose weather, market, government scheme, crop recommendation, email, SMS, and push notification preferences."
  },
  {
    id: "account-1",
    category: "Account",
    question: "Where can I change account details or privacy settings?",
    answer: "Use the Settings page to update account information, security options, data preferences, cache actions, and privacy controls."
  }
];

export const SUPPORT_CHANNELS = [
  {
    title: "Email Support",
    description: "Send documents, screenshots, and detailed issue notes.",
    value: "support@agrovision.local",
    action: "mailto:support@agrovision.local",
    icon: Mail,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Phone Support",
    description: "Talk to the support desk during working hours.",
    value: "+91 98765 43210",
    action: "tel:+919876543210",
    icon: Phone,
    color: "bg-green-50 text-green-600"
  },
  {
    title: "WhatsApp Support",
    description: "Share quick questions and receive status updates.",
    value: "Message on WhatsApp",
    action: "https://wa.me/919876543210",
    icon: MessageCircle,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "AI Chat Support",
    description: "Automated assistant for instant product guidance.",
    value: "Coming Soon",
    action: null,
    icon: Bot,
    color: "bg-purple-50 text-purple-600"
  }
];

export const USER_GUIDES = [
  {
    title: "Getting Started",
    description: "Set up your account, profile, location, and first dashboard workflow.",
    icon: FileQuestion,
    accent: "bg-gray-50 text-gray-600"
  },
  {
    title: "Crop Recommendation Guide",
    description: "Prepare farm inputs, read crop confidence, and save recommendation history.",
    icon: Sprout,
    accent: "bg-green-50 text-green-600"
  },
  {
    title: "Weather Dashboard Guide",
    description: "Use weather cards, alerts, forecasts, and advisory summaries for field planning.",
    icon: CloudSun,
    accent: "bg-sky-50 text-sky-600"
  },
  {
    title: "Government Schemes Guide",
    description: "Find eligibility details, documents, benefits, and application links.",
    icon: Landmark,
    accent: "bg-indigo-50 text-indigo-600"
  },
  {
    title: "Analytics Guide",
    description: "Interpret charts, farm health indicators, and decision history trends.",
    icon: BarChart3,
    accent: "bg-amber-50 text-amber-600"
  }
];

export const SUPPORT_STATS = [
  { label: "FAQ Topics", value: SUPPORT_FAQS.length, icon: FileQuestion, color: "bg-green-50 text-green-600" },
  { label: "Guide Cards", value: USER_GUIDES.length, icon: WalletCards, color: "bg-blue-50 text-blue-600" },
  { label: "Support Channels", value: SUPPORT_CHANNELS.length, icon: Phone, color: "bg-orange-50 text-orange-600" },
  { label: "Alert Coverage", value: "24x7", icon: Bell, color: "bg-purple-50 text-purple-600" },
  { label: "Market Help", value: "Live", icon: TrendingUp, color: "bg-rose-50 text-rose-600" },
  { label: "Profile Help", value: "Ready", icon: User, color: "bg-teal-50 text-teal-600" }
];
