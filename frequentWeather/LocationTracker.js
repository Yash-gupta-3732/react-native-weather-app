// /frequentWeather/LocationTracker.js

import BackgroundService from 'react-native-background-actions';
import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkWeatherAtFrequentLocation } from './WeatherChecker';

const sleep = (time) => new Promise(resolve => setTimeout(resolve, time));

const backgroundLocationTask = async () => {
  while (BackgroundService.isRunning()) {
    await logLocation();
    await checkWeatherAtFrequentLocation();
    await sleep(3 * 60 * 60 * 1000); // 3 hours
  }
};

const logLocation = async () => {
  Geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      let logs = JSON.parse(await AsyncStorage.getItem('locationLogs')) || [];

      logs.push({ latitude, longitude, time: Date.now() });

      // Keep only 7 days of data
      const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
      logs = logs.filter((entry) => entry.time > cutoff);

      await AsyncStorage.setItem('locationLogs', JSON.stringify(logs));
    },
    (err) => console.warn('Location error:', err),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 10000 }
  );
};

const options = {
  taskName: 'WeatherLocationTracker',
  taskTitle: 'Smart Weather Tracker Running',
  taskDesc: 'Tracking your frequent locations for weather updates',
  taskIcon: {
    name: 'ic_launcher',
    type: 'drwable',
  },
  color: '#ff00ff',
  linkingURI: 'weatherapp://home',
  parameters: {
    delay: 3000,
  },
};

// ✅ This is what App.js is importing
const setupLocationTracker = async () => {
  if (!BackgroundService.isRunning()) {
    await BackgroundService.start(backgroundLocationTask, options);
  }
};

export default setupLocationTracker;

// Optional: Stop manually if needed
export const stopLocationTracker = async () => {
  if (BackgroundService.isRunning()) {
    await BackgroundService.stop();
  }
};
