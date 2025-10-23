import React, { useEffect } from 'react';
import { AppNavigator } from './navigators/app-navigator';
import setupLocationTracker from './frequentWeather/LocationTracker';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { checkWeatherAtFrequentLocation } from './frequentWeather/WeatherChecker';

const App = () => {
  useEffect(() => {
    // Create the notification channel
    const setupNotificationChannel = async () => {
      await notifee.createChannel({
        id: 'weather-alerts',
        name: 'Weather Alerts',
        importance: AndroidImportance.HIGH,
      });
    };
    setupNotificationChannel();     // Create notification channel
    setupLocationTracker();         // Start location tracking
  }, []);

  return <AppNavigator />;
};

export default App;
