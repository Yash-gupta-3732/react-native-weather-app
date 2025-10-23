/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable eqeqeq */
import React from 'react';
import { Animated, Platform, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CardStyleInterpolators } from '@react-navigation/stack';


import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { navigationRef } from './navigation-utilities';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import OnBoardingScreen from '../Screens/onboarding/onboarding.screen.jsx';
import { colors } from '../theme/colors';
import { scale } from '../theme/scale';
import { createStyle } from './navigation.styles';
import HomeScreen from '../Screens/home/home.screen';
const av = new Animated.Value(0);
av.addListener(() => {
  return;
});
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const CombinedStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animationEnabled: true }}>
      <Stack.Screen
        name="OnBoardingScreen"
        component={OnBoardingScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
    </Stack.Navigator>
  );
};

export function AppNavigator(props) {
  return (
    <NavigationContainer ref={navigationRef} {...props}>
      {CombinedStack()}
    </NavigationContainer>
  );
}
