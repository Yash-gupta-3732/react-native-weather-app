import React from 'react';
import { TextInput, View } from 'react-native';
import { colors } from '../../theme/colors';
import createStyle from './input.styles';
import {
  InputComponentPropTypes,
  InputComponentDefaultProps,
} from './input.props';

const InputComponent = ({
  placeholder,
  value,
  secureTextEntry,
  keyboardType,
  leftAction,
  containerStyle,
  onChangeText,
}) => {
  const styles = createStyle();

  return (
    <View style={[styles.container, containerStyle]}>
      {leftAction}
      <TextInput
        placeholder={placeholder}
        value={value}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        style={[styles.input, containerStyle]}
        placeholderTextColor={colors.placeholder}
      />
    </View>
  );
};

InputComponent.propTypes = InputComponentPropTypes;
InputComponent.defaultProps = InputComponentDefaultProps;

export default InputComponent;
