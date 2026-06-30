export const SCHEME_CATEGORIES = [
  "Income Support",
  "Crop Insurance",
  "Irrigation",
  "Farm Equipment",
  "Organic Farming",
  "Soil Health",
  "Dairy",
  "Fisheries",
  "Horticulture",
  "Women Farmers",
  "Young Farmers",
  "Credit & Loans",
  "Solar Agriculture"
];

export const GOVERNMENT_SCHEMES = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Department of Agriculture and Farmers Welfare",
    category: "Income Support",
    state: "Central",
    shortDescription: "Direct income support for eligible landholding farmer families.",
    description: "PM-KISAN provides assured income support to farmer families so they can meet farm input and household needs.",
    objectives: ["Provide predictable income support", "Reduce dependence on informal credit", "Support crop input purchases"],
    benefits: ["Rs. 6,000 per year in three installments", "Direct benefit transfer to bank accounts"],
    estimatedAssistance: 6000,
    deadline: "Open throughout the year",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["Small & Marginal Farmers", "All Landholder Farmers"],
      maxFarmSize: 5,
      landOwnership: ["Owner", "Joint Owner"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 800000,
      crops: []
    },
    documents: ["Aadhaar Card", "Land records", "Bank passbook", "Mobile number"],
    applicationProcess: ["Register on the PM-KISAN portal", "Submit Aadhaar, land and bank details", "Track verification status online"],
    importantDates: ["Applications accepted year-round"],
    faqs: [
      { question: "Who can apply?", answer: "Eligible landholding farmer families can apply subject to scheme exclusions." },
      { question: "How is payment made?", answer: "Assistance is transferred directly to the registered bank account." }
    ],
    website: "https://pmkisan.gov.in/",
    contact: "PM-KISAN Helpdesk: 155261 / 011-24300606",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2019-02-24"
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Department of Agriculture and Farmers Welfare",
    category: "Crop Insurance",
    state: "Central",
    shortDescription: "Affordable crop insurance against weather, pests, disease and yield loss.",
    description: "PMFBY provides comprehensive crop insurance from pre-sowing to post-harvest risks for notified crops.",
    objectives: ["Stabilize farmer income", "Cover natural and localized crop losses", "Encourage modern risk management"],
    benefits: ["Low farmer premium rates", "Coverage for prevented sowing and post-harvest losses", "Claims based on notified crop losses"],
    estimatedAssistance: 50000,
    deadline: "Seasonal deadline varies by state and crop",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "Tenant Farmers", "Sharecroppers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: ["Rice", "Wheat", "Cotton", "Soybean", "Maize", "Sugarcane"]
    },
    documents: ["Aadhaar Card", "Land records or tenancy proof", "Sowing certificate", "Bank account details"],
    applicationProcess: ["Check notified crop and area", "Apply through bank, CSC or portal", "Submit land and crop details"],
    importantDates: ["Kharif and Rabi cutoffs are notified separately"],
    faqs: [
      { question: "Are tenant farmers eligible?", answer: "Yes, if they provide valid cultivation or tenancy proof." }
    ],
    website: "https://pmfby.gov.in/",
    contact: "PMFBY Helpdesk: 14447",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2016-01-13"
  },
  {
    id: "kcc",
    name: "Kisan Credit Card",
    ministry: "Ministry of Finance",
    department: "Department of Financial Services",
    category: "Credit & Loans",
    state: "Central",
    shortDescription: "Short-term agricultural credit for cultivation and allied activities.",
    description: "KCC helps farmers access timely working capital for crop production, post-harvest expenses and allied activities.",
    objectives: ["Provide flexible farm credit", "Reduce informal borrowing", "Support cultivation and allied activities"],
    benefits: ["Credit limit based on cropping pattern", "Interest subvention for prompt repayment", "ATM-enabled credit card facility"],
    estimatedAssistance: 300000,
    deadline: "Open throughout the year",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "Tenant Farmers", "Sharecroppers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Identity proof", "Address proof", "Land records", "Crop details", "Bank KYC documents"],
    applicationProcess: ["Visit a bank branch or online portal", "Submit KYC and land records", "Bank assesses credit limit"],
    importantDates: ["Applications accepted year-round"],
    faqs: [{ question: "Can allied farmers apply?", answer: "Yes, dairy, fisheries and allied farmers may also apply." }],
    website: "https://www.myscheme.gov.in/schemes/kcc",
    contact: "Nearest participating bank branch",
    recentlyAdded: false,
    featured: true,
    launchedAt: "1998-08-01"
  },
  {
    id: "soil-health-card",
    name: "Soil Health Card Scheme",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Department of Agriculture and Farmers Welfare",
    category: "Soil Health",
    state: "Central",
    shortDescription: "Soil testing based crop nutrient recommendations for farmers.",
    description: "The scheme provides soil nutrient status and fertilizer recommendations to promote balanced nutrient use.",
    objectives: ["Improve soil testing access", "Reduce excessive fertilizer use", "Improve productivity through balanced nutrition"],
    benefits: ["Soil nutrient report", "Crop-wise fertilizer advisory", "Improved soil management"],
    estimatedAssistance: 0,
    deadline: "Open through state agriculture departments",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Farmer ID", "Land location details", "Mobile number"],
    applicationProcess: ["Contact local agriculture office", "Submit soil sample or land details", "Receive soil health report"],
    importantDates: ["Sampling cycles vary by state"],
    faqs: [{ question: "Is it crop specific?", answer: "The advisory can be used for crop-wise nutrient planning." }],
    website: "https://soilhealth.dac.gov.in/",
    contact: "State agriculture soil testing laboratory",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2015-02-19"
  },
  {
    id: "pmksy",
    name: "Pradhan Mantri Krishi Sinchayee Yojana",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Department of Agriculture and Farmers Welfare",
    category: "Irrigation",
    state: "Central",
    shortDescription: "Micro-irrigation support for better water-use efficiency.",
    description: "PMKSY promotes irrigation access, water conservation and micro-irrigation under the Per Drop More Crop component.",
    objectives: ["Expand irrigation coverage", "Improve water-use efficiency", "Support drip and sprinkler adoption"],
    benefits: ["Subsidy for drip and sprinkler systems", "Support for water conservation assets"],
    estimatedAssistance: 75000,
    deadline: "State-wise annual application windows",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["Small & Marginal Farmers", "Dryland Farmers", "All Landholder Farmers"],
      maxFarmSize: 12.5,
      landOwnership: ["Owner", "Joint Owner"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: ["Sugarcane", "Cotton", "Vegetables", "Horticulture"]
    },
    documents: ["Aadhaar Card", "Land records", "Water source proof", "Bank passbook", "Quotation from supplier"],
    applicationProcess: ["Apply through state agriculture portal", "Submit land and irrigation details", "Install approved system after sanction"],
    importantDates: ["Annual state targets and deadlines apply"],
    faqs: [{ question: "Does rainfed land qualify?", answer: "Rainfed farms may qualify when water source and project norms are met." }],
    website: "https://pmksy.gov.in/",
    contact: "State horticulture or agriculture department",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2015-07-01"
  },
  {
    id: "smam",
    name: "Sub-Mission on Agricultural Mechanization",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Mechanization and Technology Division",
    category: "Farm Equipment",
    state: "Central",
    shortDescription: "Financial assistance for farm machinery and custom hiring centers.",
    description: "SMAM promotes farm mechanization by supporting purchase and access to agricultural machinery.",
    objectives: ["Increase mechanization access", "Reduce labor drudgery", "Promote custom hiring centers"],
    benefits: ["Subsidy on selected machinery", "Higher priority for small, women and SC/ST farmers"],
    estimatedAssistance: 125000,
    deadline: "State-wise annual application windows",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["Small & Marginal Farmers", "Women Farmers", "All Landholder Farmers"],
      maxFarmSize: 10,
      landOwnership: ["Owner", "Joint Owner", "Tenant"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Aadhaar Card", "Land proof", "Caste certificate if applicable", "Dealer quotation", "Bank details"],
    applicationProcess: ["Apply through state mechanization portal", "Select approved machine", "Submit quotation and KYC documents"],
    importantDates: ["State portal deadlines apply"],
    faqs: [{ question: "Are women farmers prioritized?", answer: "Many state implementations provide priority or higher support for women farmers." }],
    website: "https://agrimachinery.nic.in/",
    contact: "State agricultural engineering department",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2014-01-01"
  },
  {
    id: "nmsa",
    name: "National Mission for Sustainable Agriculture",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Rainfed Farming System Division",
    category: "Organic Farming",
    state: "Central",
    shortDescription: "Climate-resilient agriculture support for sustainable farm systems.",
    description: "NMSA supports sustainable agriculture through rainfed area development, soil health and climate resilience interventions.",
    objectives: ["Promote climate-resilient farming", "Improve rainfed productivity", "Support sustainable resource management"],
    benefits: ["Support for integrated farming systems", "Soil and water conservation support", "Climate resilience interventions"],
    estimatedAssistance: 50000,
    deadline: "State-wise implementation cycle",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["Dryland Farmers", "Small & Marginal Farmers", "All Landholder Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Farmer ID", "Land records", "Bank details", "Project details"],
    applicationProcess: ["Contact local agriculture office", "Submit farm plan", "Implementation through state department"],
    importantDates: ["Annual state plans apply"],
    faqs: [{ question: "Is it only for organic farming?", answer: "No, it covers wider sustainable and climate-resilient agriculture activities." }],
    website: "https://nmsa.dac.gov.in/",
    contact: "District agriculture office",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2014-01-01"
  },
  {
    id: "pkvy",
    name: "Paramparagat Krishi Vikas Yojana",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Organic Farming Cell",
    category: "Organic Farming",
    state: "Central",
    shortDescription: "Cluster-based organic farming support and certification.",
    description: "PKVY promotes organic farming through farmer clusters, input support and participatory certification.",
    objectives: ["Promote organic farming clusters", "Support organic inputs", "Build market-ready certification"],
    benefits: ["Financial assistance for organic inputs", "PGS organic certification support", "Cluster-based training"],
    estimatedAssistance: 50000,
    deadline: "State cluster enrollment periods",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["Organic Farmers", "Small & Marginal Farmers"],
      maxFarmSize: 5,
      landOwnership: ["Owner", "Joint Owner", "Tenant"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: ["Vegetables", "Pulses", "Millets", "Horticulture"]
    },
    documents: ["Aadhaar Card", "Land records", "Cluster enrollment form", "Bank passbook"],
    applicationProcess: ["Join or form organic cluster", "Enroll through state agriculture department", "Participate in certification process"],
    importantDates: ["Cluster registration windows vary by state"],
    faqs: [{ question: "Can individual farmers apply?", answer: "The scheme usually works through clusters of farmers." }],
    website: "https://pgsindia-ncof.gov.in/",
    contact: "State organic farming cell",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2015-01-01"
  },
  {
    id: "enam",
    name: "National Agriculture Market (e-NAM)",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Small Farmers Agribusiness Consortium",
    category: "Credit & Loans",
    state: "Central",
    shortDescription: "Online agricultural market access across integrated mandis.",
    description: "e-NAM creates a unified online market platform for agricultural commodities through connected mandis.",
    objectives: ["Improve price discovery", "Enable transparent trade", "Connect farmers to wider markets"],
    benefits: ["Online bidding", "Better market access", "Transparent assaying and payment processes"],
    estimatedAssistance: 0,
    deadline: "Open registration",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "FPO Members"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Farmer ID", "Bank details", "Mobile number", "Commodity details"],
    applicationProcess: ["Register on e-NAM or through mandi", "List produce", "Participate in online trade"],
    importantDates: ["Open registration"],
    faqs: [{ question: "Does e-NAM provide subsidy?", answer: "It is primarily a market access platform, not a direct subsidy scheme." }],
    website: "https://www.enam.gov.in/",
    contact: "e-NAM helpdesk through local mandi",
    recentlyAdded: false,
    featured: true,
    launchedAt: "2016-04-14"
  },
  {
    id: "aif",
    name: "Agriculture Infrastructure Fund",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Agriculture Infrastructure and Investment Division",
    category: "Credit & Loans",
    state: "Central",
    shortDescription: "Medium to long-term financing for post-harvest and farm-gate infrastructure.",
    description: "AIF supports infrastructure such as warehouses, cold chains, grading units and primary processing centers.",
    objectives: ["Build farm-gate infrastructure", "Reduce post-harvest losses", "Improve value realization"],
    benefits: ["Interest subvention", "Credit guarantee support", "Financing for eligible infrastructure projects"],
    estimatedAssistance: 2000000,
    deadline: "Open as per scheme tenure",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["FPO Members", "All Landholder Farmers", "Young Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Project report", "KYC documents", "Land or lease documents", "Bank details"],
    applicationProcess: ["Prepare project proposal", "Apply through AIF portal", "Bank appraisal and sanction"],
    importantDates: ["Applications accepted as per scheme tenure"],
    faqs: [{ question: "Is it for individual farmers?", answer: "Individuals, FPOs and other eligible entities can apply subject to project norms." }],
    website: "https://agriinfra.dac.gov.in/",
    contact: "AIF portal helpdesk",
    recentlyAdded: true,
    featured: true,
    launchedAt: "2020-08-09"
  },
  {
    id: "pm-kusum",
    name: "PM Kusum Yojana",
    ministry: "Ministry of New and Renewable Energy",
    department: "Solar Agriculture Division",
    category: "Solar Agriculture",
    state: "Central",
    shortDescription: "Solar pumps and renewable energy support for farmers.",
    description: "PM-KUSUM supports solar pumps, grid-connected solar power plants and solarization of agricultural pumps.",
    objectives: ["Promote solar irrigation", "Reduce diesel dependence", "Improve farmer energy security"],
    benefits: ["Subsidy for solar pumps", "Support for pump solarization", "Potential income from solar power"],
    estimatedAssistance: 150000,
    deadline: "State-wise application windows",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "Small & Marginal Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["Aadhaar Card", "Land records", "Electricity connection details if applicable", "Bank passbook"],
    applicationProcess: ["Apply through state renewable energy agency", "Submit pump and land details", "Install through approved vendor"],
    importantDates: ["State portal application windows apply"],
    faqs: [{ question: "Is it available in every state?", answer: "Implementation is state-led and availability depends on state targets." }],
    website: "https://pmkusum.mnre.gov.in/",
    contact: "State renewable energy agency",
    recentlyAdded: true,
    featured: true,
    launchedAt: "2019-03-08"
  },
  {
    id: "nhm",
    name: "National Horticulture Mission",
    ministry: "Ministry of Agriculture and Farmers Welfare",
    department: "Mission for Integrated Development of Horticulture",
    category: "Horticulture",
    state: "Central",
    shortDescription: "Support for horticulture crops, nurseries, protected cultivation and post-harvest management.",
    description: "NHM supports holistic growth of horticulture through production, protected cultivation, infrastructure and market linkage.",
    objectives: ["Promote horticulture diversification", "Support quality planting material", "Improve post-harvest management"],
    benefits: ["Assistance for nurseries and orchards", "Protected cultivation support", "Post-harvest infrastructure support"],
    estimatedAssistance: 100000,
    deadline: "Annual state horticulture windows",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "Small & Marginal Farmers", "Women Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: ["Fruits", "Vegetables", "Flowers", "Horticulture"]
    },
    documents: ["Aadhaar Card", "Land records", "Project estimate", "Bank details"],
    applicationProcess: ["Apply through state horticulture department", "Submit crop/project plan", "Field verification and sanction"],
    importantDates: ["State-wise windows apply"],
    faqs: [{ question: "Does it cover protected cultivation?", answer: "Yes, protected cultivation support is available under eligible components." }],
    website: "https://midh.gov.in/",
    contact: "State horticulture department",
    recentlyAdded: true,
    featured: true,
    launchedAt: "2005-01-01"
  },
  {
    id: "dairy-entrepreneurship",
    name: "Dairy Entrepreneurship Development Support",
    ministry: "Ministry of Fisheries, Animal Husbandry and Dairying",
    department: "Department of Animal Husbandry and Dairying",
    category: "Dairy",
    state: "Central",
    shortDescription: "Credit-linked support for dairy units and value addition.",
    description: "Dairy support programs help farmers establish dairy units, improve productivity and build allied income streams.",
    objectives: ["Promote dairy entrepreneurship", "Improve allied farm income", "Support value addition"],
    benefits: ["Credit-linked project financing", "Support for dairy units and equipment", "Training through local agencies"],
    estimatedAssistance: 250000,
    deadline: "Bank and state implementation windows",
    eligibility: {
      states: ["Central"],
      farmerCategories: ["All Landholder Farmers", "Women Farmers", "Young Farmers"],
      maxFarmSize: 999,
      landOwnership: ["Owner", "Joint Owner", "Tenant", "Lease"],
      gender: ["Male", "Female", "Other"],
      minAge: 18,
      maxIncome: 99999999,
      crops: []
    },
    documents: ["KYC documents", "Project report", "Bank details", "Training certificate if available"],
    applicationProcess: ["Prepare dairy project", "Apply through bank or local department", "Complete appraisal and verification"],
    importantDates: ["Depends on local implementation"],
    faqs: [{ question: "Is land mandatory?", answer: "Project feasibility and local norms decide exact requirements." }],
    website: "https://dahd.nic.in/",
    contact: "District animal husbandry office",
    recentlyAdded: true,
    featured: false,
    launchedAt: "2024-06-01"
  }
];

export const DEFAULT_ELIGIBILITY_INPUT = {
  state: "Maharashtra",
  district: "Pune",
  farmSize: "3.5",
  farmerCategory: "Small & Marginal Farmers",
  gender: "Male",
  age: "35",
  annualIncome: "250000",
  landOwnership: "Owner",
  crop: "Cotton",
  soilType: "Black Soil",
  waterAvailability: "Moderate",
  preferredCrops: ["Cotton", "Soybean", "Vegetables"]
};

const categorySignals = {
  Irrigation: {
    soilTypes: ["Black Soil", "Alluvial Soil", "Red Soil", "Sandy Soil"],
    waterAvailability: ["Low", "Moderate"]
  },
  "Solar Agriculture": {
    soilTypes: ["Black Soil", "Alluvial Soil", "Red Soil", "Sandy Soil", "Laterite Soil"],
    waterAvailability: ["Low", "Moderate", "High"]
  },
  Horticulture: {
    soilTypes: ["Alluvial Soil", "Red Soil", "Laterite Soil", "Loamy Soil"],
    waterAvailability: ["Moderate", "High"],
    crops: ["Fruits", "Vegetables", "Flowers", "Horticulture"]
  },
  "Organic Farming": {
    soilTypes: ["Black Soil", "Alluvial Soil", "Red Soil", "Loamy Soil"],
    waterAvailability: ["Low", "Moderate", "High"],
    crops: ["Vegetables", "Pulses", "Millets", "Horticulture"]
  },
  "Crop Insurance": {
    soilTypes: ["Black Soil", "Alluvial Soil", "Red Soil", "Sandy Soil", "Laterite Soil"],
    waterAvailability: ["Low", "Moderate", "High"]
  }
};

const matchesOptionalList = (allowedValues = [], farmerValue) =>
  allowedValues.length === 0 || !farmerValue || allowedValues.some((value) => value.toLowerCase() === String(farmerValue).toLowerCase());

const intersectsOptionalList = (allowedValues = [], farmerValues = []) =>
  allowedValues.length === 0 ||
  farmerValues.length === 0 ||
  allowedValues.some((value) => farmerValues.some((farmerValue) => value.toLowerCase() === String(farmerValue).toLowerCase()));

export const assessSchemeEligibility = (scheme, farmer) => {
  const stateMatches = scheme.state === "Central" || scheme.state === farmer.state || scheme.eligibility.states.includes(farmer.state);
  const districtMatches = matchesOptionalList(scheme.eligibility.districts, farmer.district);
  const farmSize = Number(farmer.farmSize) || 0;
  const age = Number(farmer.age) || 0;
  const income = Number(farmer.annualIncome) || 0;
  const farmMatches = farmSize <= scheme.eligibility.maxFarmSize;
  const categoryMatches = scheme.eligibility.farmerCategories.includes(farmer.farmerCategory);
  const genderMatches = scheme.eligibility.gender.includes(farmer.gender);
  const ageMatches = age >= scheme.eligibility.minAge;
  const incomeMatches = income <= scheme.eligibility.maxIncome;
  const ownershipMatches = scheme.eligibility.landOwnership.includes(farmer.landOwnership);
  const signal = categorySignals[scheme.category] || {};
  const schemeCrops = [...(scheme.eligibility.crops || []), ...(signal.crops || [])];
  const preferredCrops = Array.isArray(farmer.preferredCrops) ? farmer.preferredCrops : [farmer.crop].filter(Boolean);
  const cropMatches = intersectsOptionalList(schemeCrops, [farmer.crop, ...preferredCrops].filter(Boolean));
  const soilMatches = matchesOptionalList(scheme.eligibility.soilTypes || signal.soilTypes, farmer.soilType);
  const waterMatches = matchesOptionalList(scheme.eligibility.waterAvailability || signal.waterAvailability, farmer.waterAvailability);

  const checks = [stateMatches, districtMatches, farmMatches, categoryMatches, genderMatches, ageMatches, incomeMatches, ownershipMatches, cropMatches, soilMatches, waterMatches];
  const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  if (score >= 88) {
    return {
      status: "Eligible",
      score,
      reason: "Your profile matches the core location, land, category and documentation requirements."
    };
  }

  if (score >= 55) {
    return {
      status: "Possibly Eligible",
      score,
      reason: "You match several conditions, but one or more eligibility points need local verification."
    };
  }

  return {
    status: "Not Eligible",
    score,
    reason: "Your current profile does not match enough required conditions for this scheme."
  };
};
