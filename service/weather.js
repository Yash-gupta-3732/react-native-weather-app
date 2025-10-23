import axiosInstance from ".";
import { WEATHER_API_KEY } from "../config/config";

export const getWeatherByCity = async (lat, lon) => {
  try {
    const response = await axiosInstance.get(
      `/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );
    console.log('response',response)
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error.message || error);
    throw error;
  }
};

export const getWeatherByCityForecast = async (lat, lon) => {
  try {
    const response = await axiosInstance.get(
      `/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching weather forecast data:", error.message || error);
    throw error;
  }
};

export const getCityBySearch = async (city) => {
  try {
    const response = await axiosInstance.get(
      `find?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching city weather data:", error.message || error);
    throw error;
  }
};
