import { Dimensions, Platform } from 'react-native';

const { height, width } = Dimensions.get('window');
const { height: heightScreen, width: widthScreen } = Dimensions.get('screen');

export const size = { height, width };
export const sizeScreen = { height: heightScreen, width: widthScreen };

const guidelineBaseWidth = width >= 768 ? 768 : 375;
const guidelineBaseHeight =
  Platform.OS === 'ios'
    ? height >= 1024
      ? 1024
      : 812
    : height <= 550
    ? 667
    : 812;

/**
 * Function to scale a value based on the size of the screen size and the original
 * size used on the design.
 */
const scale = (sizeValue) =>
  Math.ceil((width / guidelineBaseWidth) * sizeValue);

const verticalScale = (sizeValue) =>
  Math.ceil((height / guidelineBaseHeight) * sizeValue);

const moderateScale = (sizeValue, factor = 0.5) =>
  Math.ceil(sizeValue + (scale(sizeValue) - sizeValue) * factor);

const moderateVerticalScale = (sizeValue, factor = 0.5) =>
  Math.ceil(sizeValue + (verticalScale(sizeValue) - sizeValue) * factor);

const isIpad = () => width >= 768;

export {
  isIpad,
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale
};
