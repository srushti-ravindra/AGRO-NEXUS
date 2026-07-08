/**
 * 3D Transformation Service
 * Converts SAM segmentation data into 3D scene coordinates for farm visualization
 */

/**
 * Main transformation function
 * @param {Object} droneReport - MongoDB DroneReport document
 * @returns {Object} 3D scene data with plants, tiles, hotspots
 */
function transformSegmentationTo3D(droneReport) {
  const { segmentation, location, cropType, area, report } = droneReport;

  // Calculate grid dimensions based on area (default 10x10 for small fields)
  const gridSize = Math.min(Math.ceil(Math.sqrt((area || 1) * 2)), 15);

  // Generate hotspots from segmentation percentages
  const hotspots = generateHotspotsFromSegmentation(segmentation, gridSize);

  // Generate plant health map
  const plantHealthMap = generatePlantHealthMap(
    segmentation,
    gridSize,
    cropType || "Mixed Crops"
  );

  // Generate tile moisture/nutrient map
  const tileMap = generateTileMap(segmentation, gridSize);

  return {
    gridSize,
    hotspots,
    plantHealthMap,
    tileMap,
    metadata: {
      cropType: cropType || "Mixed Crops",
      location: location || { lat: 0, lon: 0 },
      totalArea: area || 0,
      healthScore: report?.crop_health_score || 50,
      analysisDate: droneReport.createdAt,
    },
  };
}

/**
 * Generate hotspot coordinates from segmentation data
 * @param {Object} segmentation - Percentage breakdowns
 * @param {Number} gridSize - Grid dimensions
 * @returns {Array} Hotspot coordinates with severity
 */
function generateHotspotsFromSegmentation(segmentation, gridSize) {
  const hotspots = [];
  const tileSize = 8; // Match farm-3d tile size

  // Calculate stress level (high dry% + low healthy% = stressed area)
  const healthyPercent = segmentation.healthy || 0;
  const dryPercent = segmentation.dry || 0;
  const stressLevel = dryPercent - healthyPercent * 0.5;

  if (stressLevel > 5) {
    // Generate hotspots proportional to stress level
    const numHotspots = Math.max(1, Math.min(Math.ceil(stressLevel / 8), 10));

    for (let i = 0; i < numHotspots; i++) {
      const angle = (i / numHotspots) * Math.PI * 2;
      const radius = (gridSize * tileSize) / 3;

      hotspots.push({
        x: Math.cos(angle) * radius + (Math.random() - 0.5) * 10,
        z: Math.sin(angle) * radius + (Math.random() - 0.5) * 10,
        severity:
          stressLevel > 30
            ? "critical"
            : stressLevel > 15
            ? "stressed"
            : "moderate",
      });
    }
  }

  return hotspots;
}

/**
 * Generate plant health map with positions
 * @param {Object} segmentation - Percentage breakdowns
 * @param {Number} gridSize - Grid dimensions
 * @param {String} cropType - Type of crop
 * @returns {Array} Plant objects with health states
 */
function generatePlantHealthMap(segmentation, gridSize, cropType) {
  const plantMap = [];
  const tileSize = 8;
  const plantsPerTile = 1; // One plant per tile for cleaner visualization
  const totalPlants = gridSize * gridSize * plantsPerTile;

  // Distribute plants based on segmentation percentages
  const healthyCount = Math.floor(
    totalPlants * ((segmentation.healthy || 0) / 100)
  );
  const dryCount = Math.floor(totalPlants * ((segmentation.dry || 0) / 100));
  const matureCount = Math.floor(
    totalPlants * ((segmentation.mature || 0) / 100)
  );

  let plantId = 0;

  // Generate healthy plants
  for (let i = 0; i < healthyCount; i++) {
    plantMap.push({
      id: `${cropType[0]}-${plantId++}`,
      cropType,
      health: "healthy",
      age: Math.floor(Math.random() * 30) + 30, // 30-60 days
      position: generateRandomPosition(gridSize, tileSize),
    });
  }

  // Generate dry/stressed plants
  for (let i = 0; i < dryCount; i++) {
    plantMap.push({
      id: `${cropType[0]}-${plantId++}`,
      cropType,
      health: "stressed",
      age: Math.floor(Math.random() * 40) + 20, // 20-60 days
      position: generateRandomPosition(gridSize, tileSize),
    });
  }

  // Generate mature plants
  for (let i = 0; i < matureCount; i++) {
    plantMap.push({
      id: `${cropType[0]}-${plantId++}`,
      cropType,
      health: "mature",
      age: Math.floor(Math.random() * 20) + 60, // 60-80 days
      position: generateRandomPosition(gridSize, tileSize),
    });
  }

  // Fill remaining with healthy plants to reach grid size
  const remaining = totalPlants - (healthyCount + dryCount + matureCount);
  for (let i = 0; i < remaining; i++) {
    plantMap.push({
      id: `${cropType[0]}-${plantId++}`,
      cropType,
      health: "healthy",
      age: Math.floor(Math.random() * 30) + 30,
      position: generateRandomPosition(gridSize, tileSize),
    });
  }

  return plantMap;
}

/**
 * Generate tile map with moisture and nutrient data
 * @param {Object} segmentation - Percentage breakdowns
 * @param {Number} gridSize - Grid dimensions
 * @returns {Array} Tile objects with properties
 */
function generateTileMap(segmentation, gridSize) {
  const tileMap = [];
  const tileSize = 8;

  for (let x = 0; x < gridSize; x++) {
    for (let z = 0; z < gridSize; z++) {
      const posX = x * tileSize - (gridSize * tileSize) / 2 + tileSize / 2;
      const posZ = z * tileSize - (gridSize * tileSize) / 2 + tileSize / 2;

      // Determine tile properties based on segmentation
      let moisture = "optimal";
      let nutrients = "medium";
      let color = 0x1e293b; // Default dark slate

      const soilPercent = segmentation.soil || 0;
      const waterPercent = segmentation.water || 0;
      const dryPercent = segmentation.dry || 0;

      // High soil + low water = dry tiles
      if (soilPercent > 25 && waterPercent < 5) {
        moisture = "dry";
        nutrients = "low";
        color = 0x78350f; // Brown
      }
      // High water = wet tiles
      else if (waterPercent > 8) {
        moisture = "high";
        nutrients = "high";
        color = 0x1e40af; // Blue
      }
      // High dry crop = moderate moisture
      else if (dryPercent > 15) {
        moisture = "moderate";
        nutrients = "medium";
        color = 0x854d0e; // Dark yellow
      }

      tileMap.push({
        id: `Zone ${String.fromCharCode(65 + x)}${z + 1}`,
        position: { x: posX, z: posZ },
        moisture,
        nutrients,
        color,
      });
    }
  }

  return tileMap;
}

/**
 * Generate random position within grid bounds
 * @param {Number} gridSize - Grid dimensions
 * @param {Number} tileSize - Size of each tile
 * @returns {Object} x, z coordinates
 */
function generateRandomPosition(gridSize, tileSize) {
  const maxRange = (gridSize * tileSize) / 2 - tileSize;
  return {
    x: (Math.random() - 0.5) * maxRange * 2,
    z: (Math.random() - 0.5) * maxRange * 2,
  };
}

module.exports = {
  transformSegmentationTo3D,
};
