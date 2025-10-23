import { StyleSheet } from 'react-native';
import { FontSize } from '../../theme/font-size';
import { scale } from '../../theme/scale';
import { typography } from '../../theme/typography';
import { colors } from '../../theme/colors';

export const createStyle = () =>
  StyleSheet.create({
    container:{
      flex:1,

    },
    sun:{
      position: 'absolute',
      width: '150%',
      height: scale(500),
      top: '14%',
    },
    loader:{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      paddingHorizontal: scale(20),
      paddingTop: scale(20),
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: scale(10),
    },
    headerText: {
      fontSize: FontSize.FONT_16Px,
      fontFamily: typography.semiBold,
      color: colors.gray,
    },
    HeaderDate: {
      fontSize: FontSize.FONT_12Px,
      fontFamily: typography.regular,
      color: colors.gray,
    },
    hamburger:{
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      borderColor: colors.graylight,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth:1
    },
    main: {
      flex: 1,
    },
    tempContainer: {
     alignItems: 'center',
     marginTop:10
      
    },
    cityText: {
      fontSize: FontSize.FONT_20Px,
      fontFamily: typography.medium,
      color: colors.gray,
      lineHeight: scale(22),
    },
    tempText: {
      fontSize: FontSize.FONT_50Px,
      fontFamily: typography.medium,
      lineHeight: scale(55),
      color: colors.black,
      fontWeight:'700'
    },
    tempInfo: {
      fontSize: FontSize.FONT_16Px,
      fontFamily: typography.regular,
      color: colors.gray,
    },
    br24:{
      borderRadius: scale(24),
    },
    cardContainer: {
      padding: scale(20),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardVertical: {
      flex: 1,
      position:'relative',
      borderRadius: scale(24),
      overflow: 'hidden',
      padding: scale(20),
    },
    dailyLabel: {
      fontSize: FontSize.FONT_12Px,
      fontFamily: typography.regular,
      color: colors.label,
      lineHeight: scale(14),
    },
    searchContainer:{
      flex:.6,
      borderTopRightRadius:scale(30),
      borderTopLeftRadius:scale(30),
      backgroundColor:colors.white,
      paddingTop:scale(22),
      zIndex:99999,
    },
    inputContainer: {
      marginHorizontal: scale(20),
    },
    searchView:{
      marginHorizontal: scale(12),
      borderRadius: scale(4),
    },
    searchResult:{
      padding: scale(20),
      flexDirection: 'row',
      alignItems: 'center', 
      justifyContent: 'space-between',
    },
    searchResultText: {
      fontSize: FontSize.FONT_14Px,
      fontFamily: typography.regular,
      color:colors.black
    },
    searchTemp:{
      fontFamily: typography.medium,
    }

  });

