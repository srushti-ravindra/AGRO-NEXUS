const DiseasePrediction = require('../models/DiseasePrediction');
const PestPrediction = require('../models/PestPrediction');
const NDVIAnalysis = require('../models/NDVIAnalysis');
const FertilizerRequest = require('../models/FertilizerRequest');
const WeatherAdvisory = require('../models/WeatherAdvisory');
const StoreSearch = require('../models/StoreSearch');


// EXISTING DISEASE HISTORY
const getDiseaseHistory = async (req, res) => {
  try {
    const history = await DiseasePrediction.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: PEST HISTORY
const getPestHistory = async (req, res) => {
  try {
    const history = await PestPrediction.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: NDVI HISTORY
const getNDVIHistory = async (req, res) => {
  try {
    const history = await NDVIAnalysis.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// NEW: FERTILIZER HISTORY
const getFertilizerHistory = async (req, res) => {
  try {
    const history = await FertilizerRequest.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: WEATHER HISTORY
const getWeatherHistory = async (req, res) => {
  try {
    const history = await WeatherAdvisory.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: STORE SEARCH HISTORY
const getStoreHistory = async (req, res) => {
  try {
    const history = await StoreSearch.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
  
module.exports = { getDiseaseHistory, getPestHistory, getNDVIHistory, getFertilizerHistory, getWeatherHistory, getStoreHistory };