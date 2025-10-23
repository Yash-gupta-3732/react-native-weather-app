import PropTypes from 'prop-types';

/**
 * PropTypes for InputComponent
 */
export const InputComponentPropTypes = {
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string,
  secureTextEntry: PropTypes.bool,
  keyboardType: PropTypes.string,
  leftAction: PropTypes.element,
  containerStyle: PropTypes.object,
  onChangeText: PropTypes.func.isRequired,
};

/**
 * Default props for InputComponent
 */
export const InputComponentDefaultProps = {
  value: '',
  secureTextEntry: false,
  keyboardType: 'default',
  leftAction: null,
  containerStyle: {},
};
