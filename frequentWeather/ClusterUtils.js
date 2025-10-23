// /frequentWeather/ClusterUtils.js

/**
 * Groups nearby locations into a grid (~300m) and finds the most frequent one.
 * Returns the center point of the most visited grid cell.
 */
export const groupByGrid = (locations) => {
  const gridSize = 0.003; // ~300 meters per grid cell
  const frequencyMap = {};

  locations.forEach(({ latitude, longitude }) => {
    const key = `${Math.round(latitude / gridSize)}_${Math.round(longitude / gridSize)}`;
    frequencyMap[key] = (frequencyMap[key] || 0) + 1;
  });

  const sortedKeys = Object.entries(frequencyMap).sort((a, b) => b[1] - a[1]);

  const topKey = sortedKeys[0]?.[0];
  if (!topKey) return null;

  const [latKey, lonKey] = topKey.split('_').map(Number);
  return {
    latitude: latKey * gridSize,
    longitude: lonKey * gridSize,
  };
};
