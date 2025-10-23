import React from 'react';
import {View} from 'react-native';
import {scale} from '../theme/scale';

export const UI_Constants = {
  paddingH: scale(10),
  borderRadius: scale(8),
  HeaderIconSize: scale(26),
};
const renderMarginVertical = (value) => {
  return <View style={{marginVertical: scale(value || 0)}} />;
};

const renderMarginBottom = (value) => {
  return <View style={{marginBottom: scale(value || 0)}} />;
};

const renderMarginTop = (value) => {
  return <View style={{marginTop: scale(value || 0)}} />;
};

const renderPaddingVertical = (value) => {
  return <View style={{paddingVertical: scale(value || 0)}} />;
};

const renderPaddingBottom = (value) => {
  return <View style={{paddingBottom: scale(value || 0)}} />;
};

const renderPaddingTop = (value) => {
  return <View style={{paddingTop: scale(value || 0)}} />;
};

const renderMarginHorizontal = (value) => {
  return <View style={{marginHorizontal: scale(value || 0)}} />;
};
const renderFlexView = () => {
  return <View style={{flex: 1}} />;
};

export {
  renderFlexView,
  renderMarginBottom,
  renderMarginHorizontal,
  renderMarginTop,
  renderMarginVertical,
  renderPaddingBottom,
  renderPaddingTop,
  renderPaddingVertical,
};