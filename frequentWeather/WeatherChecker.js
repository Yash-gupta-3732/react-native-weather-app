// /frequentWeather/WeatherChecker.js

import AsyncStorage from '@react-native-async-storage/async-storage';
import { groupByGrid } from './ClusterUtils';
import { WEATHER_API_KEY } from "../config/config";
import notifee from '@notifee/react-native';

export const showWeatherNotification = async (title, message) => {
  await notifee.displayNotification({
    title: title,
    body: message,
    android: {
      channelId: 'weather-alerts',
      pressAction: {
        id: 'default',
      },
    },
  });
};


// Check the weather at the most frequently visited location
export const checkWeatherAtFrequentLocation = async () => {
  try {
  //   const logs = JSON.parse(await AsyncStorage.getItem('locationLogs')) || [];

  const logs = Array(10).fill().map(() => ({
    latitude: 28.6139,  // New Delhi
    longitude: 77.2090,
    time: Date.now()
  }));

  await AsyncStorage.setItem('locationLogs', JSON.stringify(logs));
    console.log('[WeatherChecker] Location logs:', logs);

    if (logs.length < 5) return; // Not enough data yet

    const frequentLoc = groupByGrid(logs);
    console.log('[WeatherChecker] Frequent location:', frequentLoc);
    if (!frequentLoc) return;

    const { latitude, longitude } = frequentLoc;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`
    );
    const data = await response.json();
    console.log('[WeatherChecker] API response:', data);

    const condition = data.weather?.[0]?.main;
    const temp = data.main?.temp;
    console.log('[WeatherChecker] Weather data:', { condition, temp });

    if (!condition || temp === undefined) return;

    // Customize your conditions here
    if (['Rain', 'Thunderstorm', 'Snow'].includes(condition)) {
      console.log('[WeatherChecker] Sending weather notification');
      await
      showWeatherNotification(
        'Weather Alert 🌦',
        `Expected ${condition}, ${Math.round(temp)}°C at a frequent location.` 
      );
    }
  }

  catch (err) {
    console.warn('[WeatherChecker] Failed to check weather:', err);
  }
};
