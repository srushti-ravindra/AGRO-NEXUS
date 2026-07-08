import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ToggleSwitch from "./ToggleSwitch";

const cropTypes = [
  "Rice",
  "Wheat",
  "Maize",
  "Cotton",
  "Sugarcane",
  "Tomato",
  "Potato",
  "Onion",
  "Soybean",
  "Chickpea",
  "Groundnut",
  "Sunflower",
  "Other",
];

export default function SoilCropForm({
  metadata,
  setMetadata,
  onGetRecommendation,
  analysisComplete,
  loading,
}) {
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  useEffect(() => {
    if (useCurrentLocation) {
      getCurrentLocation();
    }
  }, [useCurrentLocation]);

  const getCurrentLocation = () => {
    setGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMetadata({
            ...metadata,
            lat: position.coords.latitude.toFixed(6),
            lon: position.coords.longitude.toFixed(6),
          });
          setGettingLocation(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Failed to get location. Please enter manually.");
          setGettingLocation(false);
          setUseCurrentLocation(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
      setGettingLocation(false);
      setUseCurrentLocation(false);
    }
  };

  const handleInputChange = (field, value) => {
    setMetadata({
      ...metadata,
      [field]: value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
        Soil & Crop Data
      </h2>

      <div className="space-y-5">
        {/* Use Current Location Toggle */}
        <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-700/50 rounded-lg p-4">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Use Current Location
          </span>
          <ToggleSwitch
            enabled={useCurrentLocation}
            setEnabled={setUseCurrentLocation}
            leftLabel=""
            rightLabel=""
          />
        </div>

        {gettingLocation && (
          <div className="text-sm text-green-600 text-center">
            Getting your location...
          </div>
        )}

        {/* Crop Type */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Crop Type
          </label>
          <select
            value={metadata.cropType || ""}
            onChange={(e) => handleInputChange("cropType", e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          >
            <option value="">Select crop type</option>
            {cropTypes.map((crop) => (
              <option key={crop} value={crop}>
                {crop}
              </option>
            ))}
          </select>
        </div>

        {/* Location Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Latitude
            </label>
            <input
              type="number"
              step="0.000001"
              value={metadata.lat || ""}
              onChange={(e) => handleInputChange("lat", e.target.value)}
              disabled={useCurrentLocation}
              placeholder="15.5"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition disabled:bg-slate-100 dark:disabled:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Longitude
            </label>
            <input
              type="number"
              step="0.000001"
              value={metadata.lon || ""}
              onChange={(e) => handleInputChange("lon", e.target.value)}
              disabled={useCurrentLocation}
              placeholder="75.5"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition disabled:bg-slate-100 dark:disabled:bg-slate-800"
            />
          </div>
        </div>

        {/* Nutrient Fields */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
            Soil Nutrients (ppm)
          </h3>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Nitrogen (N)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.nitrogen || ""}
                onChange={(e) => handleInputChange("nitrogen", e.target.value)}
                placeholder="45"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Phosphorus (P)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.phosphorus || ""}
                onChange={(e) =>
                  handleInputChange("phosphorus", e.target.value)
                }
                placeholder="30"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Potassium (K)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.potassium || ""}
                onChange={(e) => handleInputChange("potassium", e.target.value)}
                placeholder="35"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Sulphur (S)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.sulphur || ""}
                onChange={(e) => handleInputChange("sulphur", e.target.value)}
                placeholder="20"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Zinc (Zn)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.zinc || ""}
                onChange={(e) => handleInputChange("zinc", e.target.value)}
                placeholder="5"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Iron (Fe)
              </label>
              <input
                type="number"
                step="0.1"
                value={metadata.iron || ""}
                onChange={(e) => handleInputChange("iron", e.target.value)}
                placeholder="10"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Soil pH and Field Area */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Soil pH
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="14"
              value={metadata.ph || ""}
              onChange={(e) => handleInputChange("ph", e.target.value)}
              placeholder="6.5"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Field Area (hectares)
            </label>
            <input
              type="number"
              step="0.1"
              value={metadata.area || ""}
              onChange={(e) => handleInputChange("area", e.target.value)}
              placeholder="2.5"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Get Recommendation Button */}
        {analysisComplete && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onGetRecommendation}
            disabled={loading || !metadata.cropType}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg ${
              loading || !metadata.cropType
                ? "bg-slate-400 dark:bg-slate-600 text-slate-600 dark:text-slate-400 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white hover:shadow-xl"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="animate-spin rounded-full h-6 w-6 border-3 border-white/30 border-t-white"></div>
                <span className="text-white font-bold">
                  Generating Full Report...
                </span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>📊</span>
                <span>Get Full Recommendation Report</span>
              </span>
            )}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
