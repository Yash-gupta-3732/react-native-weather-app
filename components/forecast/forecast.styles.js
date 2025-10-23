import { StyleSheet } from 'react-native'
import { colors } from '../../theme/colors'
import { scale } from '../../theme/scale'
import { typography } from '../../theme/typography'
import { FontSize } from '../../theme/font-size'

const createStyles = () =>
    StyleSheet.create({
        dayContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: scale(20),
            columnGap: scale(14),
        },
        cloudContainer: {
            width: scale(60),
            height: scale(60),
            borderRadius: scale(100),
            alignItems: 'center',
            justifyContent: 'center',
        },
        iconCloud: {
            width: scale(40),
            height: scale(40),
        },
        degreeContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            borderWidth: 1,
            borderColor: colors.white,
            borderRadius: scale(30),
            paddingHorizontal: scale(12),
            height: '100%',
        },
        temp: {
            flex: 1,
        },
        degree: {
            fontSize: FontSize.FONT_20Px,
            fontFamily: typography.medium,
        },
        date: {
            fontSize: FontSize.FONT_14Px,
            fontFamily: typography.regular,
            color: colors.label,
        },

        aic: {
            alignItems: 'center',
        },
    
    }
);

export default createStyles;