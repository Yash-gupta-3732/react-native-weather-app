import React from 'react';
import { Image, SafeAreaView, View,Text } from 'react-native';
import assets from '../../Assets';
import { createStyle } from './onboarding.style';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '../../theme/colors';
import Button from '../../components/button/component';
import {navigate} from '../../navigators/navigation-utilities';
const OnBoardingScreen = () => {
  const styles = createStyle();
  const { clearsun, cloud, rings } = assets;
  
  return (
    <LinearGradient
    colors={[colors.skyblue, colors.lightblue]}
    style={styles.container}
    >
      <Image resizeMode='contain' source={rings} style={styles.rings}/>
      <Image resizeMode='contain' source={clearsun}style={styles.sun}/>
      <Image resizeMode='contain' source={cloud}style={styles.cloud}/>
      <View style={styles.content}>
        <View style={{marginVertical:25}}>
          <Text style={styles.title}>
            Never get caught in the rain again
          </Text>
          <Text style={styles.text}>Stay ahead of the weather with our accurate forecasts</Text>
        </View>
        <Button text='Get Started' onPress={()=>navigate('HomeScreen')}/>

      </View>

   </LinearGradient>
  );
};

export default OnBoardingScreen;
