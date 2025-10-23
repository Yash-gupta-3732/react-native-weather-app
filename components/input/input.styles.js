import { StyleSheet } from 'react-native'
import { scale } from '../../theme/scale'
import { colors } from '../../theme/colors'
import { FontSize } from '../../theme/font-size'
import { typography } from '../../theme/typography'

const createStyle = () =>
    StyleSheet.create({
        container: {
            borderWidth: 1,
            borderColor: colors.graylight,
            borderRadius: scale(10),
            backgroundColor: colors.white,
            marginTop: scale(12),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: scale(12),
            paddingRight: scale(10),
        },
        input: {
            flex: 1,
            fontSize: FontSize.FONT_13Px,
            fontFamily: typography.regular,
            color: colors.black,
            paddingVertical: scale(12),

        },
    })

export default createStyle;

