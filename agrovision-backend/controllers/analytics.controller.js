const getAnalyticsSummary = async (req, res) => {
  try {
    // Generate mock analytics data
    const totalUsers = Math.floor(Math.random() * 451 + 50);
    const totalPredictions = Math.floor(Math.random() * 1801 + 200);
    const totalFertilizerRequests = Math.floor(Math.random() * 351 + 50);
    const totalPestPredictions = Math.floor(Math.random() * 271 + 30);
    const totalDiseaseDetections = Math.floor(Math.random() * 231 + 20);
    const totalNDVIAnalysis = Math.floor(Math.random() * 191 + 10);

    res.status(200).json({
      totalUsers,
      totalPredictions,
      totalFertilizerRequests,
      totalPestPredictions,
      totalDiseaseDetections,
      totalNDVIAnalysis,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAnalyticsSummary };
