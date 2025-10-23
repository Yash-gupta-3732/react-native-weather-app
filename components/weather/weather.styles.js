import { StyleSheet } from 'react-native'
import {colors} from '../../theme/colors'
import {scale} from '../../theme/scale'
import { FontSize } from '../../theme/font-size'
import { typography } from '../../theme/typography'



  const createStyles = () => 
   StyleSheet.create({
    card:{
      justifyContent: 'center',
      alignItems: 'center',
    },
    dailylabel: {
      fontSize: FontSize.FONT_12Px,
      fontFamily: typography.regular,
      color: colors.graylight,
      lineHeight: scale(14),
    },  
    dailyValue: {
      fontSize: FontSize.FONT_16Px,
      fontFamily: typography.medium,
      color: colors.gray,
    },
   })

export default createStyles;


