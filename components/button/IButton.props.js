import React from 'react';
import PropTypes from 'prop-types';
import { Pressable, Text } from 'react-native';
import { createStyles } from './button.styles';

const Button = ({ text, textStyles, buttonStyles, onPress, component }) => {
  const styles = createStyles();
  return (
    <Pressable onPress={onPress} style={[styles.container, buttonStyles]}>
      {component}
      <Text style={[styles.text, textStyles]}>{text}</Text>
    </Pressable>
  );
};

Button.propTypes = {
  onPress: PropTypes.func,
  text: PropTypes.string.isRequired,
  buttonStyles: PropTypes.object,
  textStyles: PropTypes.object,
  component: PropTypes.element,
};

export default Button;
