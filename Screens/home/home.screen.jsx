import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, Image } from 'react-native';
import { createStyle } from './home.styles';
import { colors } from '../../theme/colors';
import LinearGradient from 'react-native-linear-gradient';
import assets from '../../Assets';
import * as Icons from 'react-native-heroicons/solid';
import { scale } from '../../theme/scale';
import { renderMarginBottom } from '../../utils/ui-utils';
import WeatherCard from '../../components/weather/component';
import ForeCastCard from '../../components/forecast/component';
import BottomSheet from '../../components/bottomSheet/BottomSheet';
import InputComponent from '../../components/input/component';
import { WeatherDataPropType } from './home.props';
import PropTypes from 'prop-types';
import { getWeatherByCity, getWeatherByCityForecast, getCityBySearch } from '../../service/weather';
import { getWeatherDataAtTime } from '../../utils';
import moment from 'moment';
import debounce from 'lodash.debounce';
import { ActivityIndicator } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import requestLocationPermission from '../../Permission/requestLocationPermission'



const HomeScreen = () => {
  const styles = createStyle();
  const { halfsun } = assets;

  const [weather, setWeather] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);

  useEffect(() => {
    getCurrentLocation()
    if (lat && lon) {
      getWeather(); // Only called when lat & lon are both available
    }
  }, [lat, lon]);

  const getCurrentLocation = async () => {
    setLoading(true);
    console.log("latlon", lat, lon);
    const hasPermission = await requestLocationPermission();
    console.log("perm", hasPermission)
    const fallbackLat = 28.6139;
    const fallbackLon = 77.2090;

    if (!hasPermission) {
      console.log('Permission denied. Using fallback coordinates.');
      setLat(fallbackLat);
      setLon(fallbackLon);
      return;
    }

    let didRespond = false;

    const timeout = setTimeout(() => {
      if (!didRespond) {
        // this only runs if GPS doesn't respond in 5s
        setLat(fallbackLat);
        setLon(fallbackLon);
      }
    }, 4000);
    Geolocation.getCurrentPosition(
      (position) => {
        didRespond = true;   // ✅ prevent fallback from executing
        clearTimeout(timeout); // ✅ cancel fallback
        const { latitude, longitude } = position.coords;
        console.log('Current Location:', latitude, longitude);
        setLat(latitude);
        setLon(longitude);
      },
      (error) => {
        didRespond = true;
        clearTimeout(timeout);
        console.log('Location error:', error);
        setLat(fallbackLat);
        setLon(fallbackLon);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 10000 }
    );
  };

  const getWeather = async () => {
    setLoading(true);
    try {
      const data = await getWeatherByCity(lat, lon);
      console.log('data ', data)
      if (data) {
        setLoading(false);
        setWeather(data);
        getForeCast(data?.coord?.lat, data?.coord?.lon);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const getForeCast = async (lat, lon) => {
    setLoading(true);
    try {
      const foreCastData = await getWeatherByCityForecast(lat, lon);
      console.log('Forecast API response:', foreCastData);

      const foreCastList = getWeatherDataAtTime(foreCastData?.list, 17);
      console.log('forecastlsi', foreCastList)
      if (foreCastData) {
        setLoading(false);
        setForecast(foreCastList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const searchCity = async (text) => {
    if (text.length < 1) return;
    setLoading(true);
    try {
      const searchData = await getCityBySearch(text);
      console.log('searchData', searchData)
      if (searchData?.list?.length) {
        setSearchResults(searchData.list);
      } else {
        setSearchResults([]);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  const debounceSearch = useCallback(
    debounce((text) => {
      searchCity(text);
      console.log('cityText', text)
    }, 800), []
  );
  const handleSearchTextChange = (text) => {
    setSearchText(text);
    debounceSearch(text);
  };
  const date = moment.unix(weather?.dt ?? 0).format('ddd, DD MMM');

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={scale(30)} color={colors.home.primary} />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.home.primary, colors.home.secondary]}
        style={StyleSheet.absoluteFill}
        pointerEvents="box-none"
      />
      <Image source={halfsun} resizeMode="contain" style={styles.sun} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerText}>Hello!</Text>
            <Text style={styles.HeaderDate}>{date}</Text>
          </View>
          <Pressable onPress={() => {
            setShowSearch(true)
          }} style={styles.hamburger}>
            <Icons.MagnifyingGlassIcon color={colors.graylight} size={scale(24)} />
          </Pressable>
        </View>

        <View style={styles.main}>
          <View style={styles.tempContainer}>
            <Text style={styles.cityText}>{weather?.name}</Text>
            <Text style={styles.tempText}>{weather?.main.temp} °C</Text>
            <Text style={styles.tempInfo}>{weather?.weather[0]?.description}</Text>
          </View>

          {renderMarginBottom(20)}

          <View pointerEvents="none">
            <LinearGradient
              pointerEvents="none"
              style={styles.br24}
              colors={[colors.card.primary, colors.card.secondary]}
            >
              <View style={styles.cardContainer}>
                <WeatherCard label="Feels like" value={weather?.main?.feels_like + ' °C'} />
                <WeatherCard label="Humidity" value={weather?.main?.humidity + ' %'} />
                <WeatherCard label="Pressure" value={weather?.main?.pressure + ' hPa'} />
              </View>
            </LinearGradient>
          </View>

          {renderMarginBottom(20)}

          <View style={styles.cardVertical}>
            <LinearGradient
              pointerEvents="none"
              style={StyleSheet.absoluteFill}
              colors={[colors.card.primary, colors.card.secondary]}
            />
            <Text style={styles.dailyLabel}>Next day</Text>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={forecast}
              renderItem={({ item }) => (
                <ForeCastCard
                  cloud={item?.clouds?.all}
                  temp={item?.main?.temp}
                  date={moment.unix(item?.dt ?? 0).format('ddd, D MMM')}
                />
              )}
            />
          </View>
        </View>
      </View>

      <BottomSheet visible={showSearch} setVisible={setShowSearch}>
        <View style={styles.searchContainer}>
          <InputComponent
            value={searchText}
            containerStyle={styles.inputContainer}
            onChangeText={handleSearchTextChange}
            placeholder="Search..."
          />
          {renderMarginBottom(12)}
          <View style={styles.searchView}>
            {console.log("searchres", searchResults)}
            <FlatList
              showsVerticalScrollIndicator={false}
              data={searchResults}
              keyExtractor={(item, index) => item.id?.toString() ?? index.toString()}
              renderItem={({ item }) => (
                <Pressable onPress={() => {
                  setWeather(item)
                  getForeCast(item?.coord?.lat, item?.coord?.lon)
                  setShowSearch(false)
                }}

                  style={styles.searchResult}>
                  <Text style={styles.searchResultText}>{item?.name} {item?.sys?.country}</Text>
                  <Text style={[styles.searchResultText, styles.searchTemp]}>{item?.main?.temp} °C</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </BottomSheet>
    </View>
  );
};
HomeScreen.PropTypes = WeatherDataPropType

export default HomeScreen;
