import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import styles from './BottomSheet.styles';

/**
 * @param {Object} props
 * @param {boolean} props.visible
 * @param {(e: any) => void} props.setVisible
 * @param {JSX.Element} props.children
 */
 const BottomSheet = ({ visible, setVisible, children }) => {
  return (
    <Modal
      presentationStyle="overFullScreen"
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => setVisible(false)}
    >
      <Pressable onPress={() => setVisible(false)} style={styles.dim} />
      <View style={styles.modalOverlay}>{children}</View>
    </Modal>
  );
};
export default BottomSheet;