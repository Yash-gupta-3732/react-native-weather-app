import moment from "moment";

/**
 * Filters weather data to return entries that match a specific hour.
 * @param {Array} WeatherData - Array of weather data objects with a `dt` (timestamp) property.
 * @param {number} [targetHour=12] - The hour to match (default is 12).
 * @returns {Array} Filtered weather data for the given hour.
 */
export const getWeatherDataAtTime = (WeatherData, targetHour = 12) => {
  return WeatherData.filter(({ dt }) => {
    const date = moment.unix(dt);
    return date.hour() === targetHour;
  });
};
