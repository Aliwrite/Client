import React from 'react';
import { StyleSheet, TouchableOpacity, Linking, Alert, Image } from 'react-native';

const WhatsAppButton = ({ phoneNumber, message, image }) => {
  const handlePress = async () => {
    const encodedMessage = encodeURIComponent(message || ''); // Encode message for URL
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'WhatsApp is not installed on this device.');
      }
    } catch (error) {
      console.error('Failed to open WhatsApp:', error);
      Alert.alert('Error', 'Could not open WhatsApp.');
    }
  };

  return (
    <TouchableOpacity style={styles.whatsappbtn} onPress={handlePress}>
        <Image source={image} style={{ width: 20, height: 20 }} />
    </TouchableOpacity>
  );
};

export default WhatsAppButton;

const styles = StyleSheet.create({
  whatsappbtn: {
    width: 40,
    height: 40,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e6e6e6',
  },
});