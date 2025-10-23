import { View, Text, Image, Pressable } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import assets from '../../Assets'
import createStyles from './forecast.styles'
import { colors } from '../../theme/colors'
import PropTypes from 'prop-types'

const ForeCastCard = ({ temp, cloud, date }) => {
    const styles = createStyles();
    console.log('clouds',cloud)
    const { foggycloud, sunnycloud, rainycloud } = assets;
    const getIcon = (cloudCoverage) => {
         console.log('cloudCoverage',cloudCoverage)
        switch (true) {
            case cloudCoverage <= 10:
                return sunnycloud;
            case cloudCoverage > 10 && cloudCoverage <= 50:
                return sunnycloud;
            case cloudCoverage > 50 && cloudCoverage < 90:
                return foggycloud;
            case cloudCoverage >= 90:
                return rainycloud;
            default:
                return sunnycloud; // Default icon if no match
        }

    };
    return (
        <Pressable style={styles.dayContainer}>
            <LinearGradient
                colors={[colors.cloud.primary, colors.cloud.secondary]}
                style={styles.cloudContainer}
            >
                <Image
                    source={getIcon(cloud)}
                    style={styles.iconCloud}
                    resizeMode='contain'
                />
            </LinearGradient >
            <View style={styles.degreeContainer}>
                <View style={[styles.temp, styles.aic]}>
                    <Text style={styles.degree}>{temp}&#176;</Text>
                </View>
                <View style={styles.temp}>
                    <Text style={styles.date}>{date}</Text>
                </View>
            </View>
        </Pressable>
    );
};

ForeCastCard.propTypes = {
    date: PropTypes.string,
    cloud: PropTypes.number,
    temp: PropTypes.number,
};
export default ForeCastCard;