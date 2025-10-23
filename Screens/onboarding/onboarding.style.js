import { StyleSheet } from 'react-native';
import { FontSize } from '../../theme/font-size';
import { scale } from '../../theme/scale';
import { typography } from '../../theme/typography';
import { colors } from '../../theme/colors';

export const createStyle = () =>
  StyleSheet.create({
   container:{
    flex: 1,
  
   },
   sun: {
    position: 'absolute',
    top: scale(50),
    left: 0,
    width: scale(100),
    height: scale(220),
   },
   rings:{
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '80%',
    right: 0,
   },
    cloud: {
      position: 'absolute',
      bottom: '20%',
      width: scale(530),
      height: scale(350),
    },
    content:{
      flex:0.5,
      position:'absolute',
      bottom:90,
      paddingHorizontal:14
    },
    title:{
      fontSize:FontSize.FONT_45Px,
    },
    text:{
      fontSize:FontSize.FONT_18Px,
    }

  });

