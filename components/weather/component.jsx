import React from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { scale } from '../../theme/scale';
import { colors } from '../../theme/colors';
import createStyles from './weather.styles';
import { renderMarginBottom } from '../../utils/ui-utils';
const WeatherCard = ({ label, value }) => {
const iconMap = {
  'Feels like': <FontAwesome5 name="temperature-high" size={scale(20)} color={colors.graylight} />,
  'Humidity': <FontAwesome5 name="tint" size={scale(20)} color={colors.graylight} />,
  'Pressure': <FontAwesome5 name="tachometer-alt" size={scale(20)} color={colors.graylight} />,
  'Default': <FontAwesome5 name="sun" size={scale(20)} color={colors.graylight} />,
};

  const styles = createStyles();
  const IconComponent = iconMap[label] || iconMap['Default'];

  return (
    <View style={styles.card}>
      {IconComponent}
      {renderMarginBottom(3)}
      <Text style={styles.dailylabel}>{label}</Text>
      {renderMarginBottom(2)}
      <Text style={styles.dailyValue}>{value}</Text>
    </View>
  );
};

WeatherCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default WeatherCard;
