import PropTypes from 'prop-types';

export const WeatherDataPropType = PropTypes.shape({
  base: PropTypes.string,
  clouds: PropTypes.shape({
    all: PropTypes.number,
  }),
  cod: PropTypes.number,
  coord: PropTypes.shape({
    lat: PropTypes.number,
    lon: PropTypes.number,
  }),
  dt: PropTypes.number,
  id: PropTypes.number,
  main: PropTypes.shape({
    feels_like: PropTypes.number,
    humidity: PropTypes.number,
    pressure: PropTypes.number,
    temp: PropTypes.number,
    temp_max: PropTypes.number,
    temp_min: PropTypes.number,
    sea_level: PropTypes.number,
    grnd_level: PropTypes.number,
  }),
  name: PropTypes.string,
  sys: PropTypes.shape({
    country: PropTypes.string,
    sunrise: PropTypes.number,
    sunset: PropTypes.number,
  }),
  timezone: PropTypes.number,
  visibility: PropTypes.number,
  weather: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      main: PropTypes.string,
      description: PropTypes.string,
      icon: PropTypes.string,
    })
  ),
  wind: PropTypes.shape({
    speed: PropTypes.number,
    deg: PropTypes.number,
    gust: PropTypes.number,
  }),
});

