import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  FileImage,
  Loader2,
  Upload,
  WandSparkles,
  X
} from "lucide-react";
import toast from "react-hot-toast";

import { analyzeSoil, analyzeSoilCard, extractSoilCard } from "../../services/soilService";

const INITIAL_VALUES = {
  N: "",
  P: "",
  K: "",
  ph: "",
  temperature: "",
  humidity: "",
  rainfall: ""
};

const DEFAULT_CLIMATE_VALUES = {
  temperature: "28",
  humidity: "65",
  rainfall: "80"
};

const FIELD_CONFIG = [
  { name: "N", label: "Nitrogen (N)", step: "1" },
  { name: "P", label: "Phosphorus (P)", step: "1" },
  { name: "K", label: "Potassium (K)", step: "1" },
  { name: "ph", label: "Soil pH", step: "0.1" },
  { name: "temperature", label: "Temperature", step: "0.1" },
  { name: "humidity", label: "Humidity", step: "0.1" },
  { name: "rainfall", label: "Rainfall", step: "0.1" }
];

const normalizeNumber = (value) => {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? String(parsed) : "";
};

const normalizeSoilType = (value) => {
  const text = String(value || "").toLowerCase();

  if (text.includes("black")) return "black";
  if (text.includes("red")) return "red";
  if (text.includes("laterite")) return "laterite";
  if (text.includes("alluvial")) return "alluvial";
  if (text.includes("sandy")) return "sandy-loam";
  if (text.includes("loam")) return "loamy";

  return "";
};

const readFileAsDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const getErrorMessage = (error, fallback) => {
  const detail = error?.response?.data?.detail;

  if (typeof detail === "string") {
    return detail;
  }

  if (detail?.message) {
    return detail.message;
  }

  return fallback;
};

const buildClimatePayload = (values) => ({
  temperature: Number(values.temperature || DEFAULT_CLIMATE_VALUES.temperature),
  humidity: Number(values.humidity || DEFAULT_CLIMATE_VALUES.humidity),
  rainfall: Number(values.rainfall || DEFAULT_CLIMATE_VALUES.rainfall)
});

const applyBackendSoilResult = ({ result, onApply, setValues, setExtraction, setAnalysis }) => {
  const nextExtraction = result.extracted || null;
  const nextValues = result.values || {};
  const nextAnalysis = result.analysis || result;

  setExtraction(nextExtraction);
  setAnalysis(nextAnalysis);
  setValues((prev) => ({
    ...prev,
    N: normalizeNumber(nextValues.N),
    P: normalizeNumber(nextValues.P),
    K: normalizeNumber(nextValues.K),
    ph: normalizeNumber(nextValues.ph),
    temperature: normalizeNumber(nextValues.temperature) || prev.temperature || DEFAULT_CLIMATE_VALUES.temperature,
    humidity: normalizeNumber(nextValues.humidity) || prev.humidity || DEFAULT_CLIMATE_VALUES.humidity,
    rainfall: normalizeNumber(nextValues.rainfall) || prev.rainfall || DEFAULT_CLIMATE_VALUES.rainfall
  }));

  onApply({
    values: nextValues,
    extracted: nextExtraction,
    analysis: nextAnalysis,
    soilType: normalizeSoilType(nextExtraction?.soil_type)
  });
};

export default function SoilHealthCardButton({ onApply, currentLocation }) {
  const fileInputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState("");
  const [mimeType, setMimeType] = useState("image/jpeg");
  const [values, setValues] = useState(INITIAL_VALUES);
  const [extraction, setExtraction] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [extracting, setExtracting] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const canAnalyze = useMemo(() => {
    const hasRequiredValues = ["N", "P", "K", "ph"]
      .every((key) => values[key] !== "" && Number.isFinite(Number(values[key])));

    return hasRequiredValues || Boolean(preview);
  }, [preview, values]);

  const reset = () => {
    setPreview("");
    setMimeType("image/jpeg");
    setValues(INITIAL_VALUES);
    setExtraction(null);
    setAnalysis(null);
    setExtracting(false);
    setAnalyzing(false);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }

    setExtraction(null);
    setAnalysis(null);
    setMimeType(file.type || "image/jpeg");

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setPreview(dataUrl);
    } catch {
      toast.error("Unable to read this soil card image.");
    }
  };

  const handleExtract = async () => {
    if (!preview) {
      toast.error("Upload a soil health card first.");
      return;
    }

    setExtracting(true);
    setAnalysis(null);

    try {
      const data = await extractSoilCard({
        imageBase64: preview,
        mimeType
      });

      setExtraction(data);
      setValues((prev) => ({
        ...prev,
        N: normalizeNumber(data.N),
        P: normalizeNumber(data.P),
        K: normalizeNumber(data.K),
        ph: normalizeNumber(data.ph),
        temperature: prev.temperature || DEFAULT_CLIMATE_VALUES.temperature,
        humidity: prev.humidity || DEFAULT_CLIMATE_VALUES.humidity,
        rainfall: prev.rainfall || DEFAULT_CLIMATE_VALUES.rainfall
      }));
      toast.success("Soil card values extracted.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to extract values from this image."));
    } finally {
      setExtracting(false);
    }
  };

  const handleValueChange = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleAnalyze = async () => {
    const hasRequiredValues = ["N", "P", "K", "ph"]
      .every((key) => values[key] !== "" && Number.isFinite(Number(values[key])));

    if (!canAnalyze) {
      toast.error("Upload a soil health card or enter readable N, P, K and pH values.");
      return;
    }

    const climatePayload = buildClimatePayload(values);

    setAnalyzing(true);

    try {
      if (preview && !hasRequiredValues) {
        const result = await analyzeSoilCard({
          imageBase64: preview,
          mimeType,
          ...climatePayload
        });

        applyBackendSoilResult({
          result,
          onApply,
          setValues,
          setExtraction,
          setAnalysis
        });

        toast.success("Soil card image analyzed and added to recommendation.");
        return;
      }

      const payload = {
        N: Number(values.N),
        P: Number(values.P),
        K: Number(values.K),
        ph: Number(values.ph),
        ...climatePayload
      };

      const result = await analyzeSoil(payload);
      setAnalysis(result);

      onApply({
        values: payload,
        extracted: extraction,
        analysis: result,
        soilType: normalizeSoilType(extraction?.soil_type)
      });

      toast.success("Soil card data added to recommendation.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to analyze this soil card right now."));
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
      >
        <FileImage className="h-4 w-4" />
        Add Soil Health Card
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Soil Health Card</h3>
                  <p className="text-sm text-gray-500">
                    {currentLocation?.district || "Farm"} {currentLocation?.state ? `, ${currentLocation.state}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  aria-label="Close soil health card dialog"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex min-h-56 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4 text-center hover:border-emerald-300 hover:bg-emerald-50"
                  >
                    {preview ? (
                      <img
                        src={preview}
                        alt="Uploaded soil health card preview"
                        className="max-h-72 w-full rounded-md object-contain"
                      />
                    ) : (
                      <>
                        <Upload className="mb-3 h-8 w-8 text-emerald-600" />
                        <span className="text-sm font-semibold text-gray-800">Upload soil health card image</span>
                        <span className="mt-1 text-xs text-gray-500">PNG, JPG, JPEG or WEBP</span>
                      </>
                    )}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    className="hidden"
                    onChange={handleFile}
                  />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleExtract}
                      disabled={!preview || extracting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {extracting ? <Loader2 className="h-4 w-4 animate-spin" /> : <WandSparkles className="h-4 w-4" />}
                      Extract Values
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Reset
                    </button>
                  </div>

                  {extraction?.notes?.length > 0 && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                      <div className="mb-1 flex items-center gap-2 font-semibold">
                        <AlertTriangle className="h-4 w-4" />
                        Review extraction
                      </div>
                      {extraction.notes.join(" ")}
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {FIELD_CONFIG.map((field) => (
                      <label key={field.name} className="block">
                        <span className="mb-1 block text-sm font-medium text-gray-700">{field.label}</span>
                        <input
                          type="number"
                          name={field.name}
                          step={field.step}
                          value={values[field.name]}
                          onChange={handleValueChange}
                          className="w-full rounded-md border border-gray-300 bg-gray-50 p-2 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                        />
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!canAnalyze || analyzing}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    Analyze & Apply
                  </button>

                  {analysis && (
                    <div className="rounded-lg border border-green-100 bg-green-50 p-4 text-sm text-green-900">
                      <div className="mb-2 font-semibold">Soil analysis attached</div>
                      <div className="grid grid-cols-2 gap-2">
                        <span>Health score</span>
                        <span className="font-semibold">{analysis.soil_health_score ?? analysis.sustainability_score ?? "Ready"}</span>
                        <span>pH status</span>
                        <span className="font-semibold">{analysis.ph_status || "Included"}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
