import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Linking, Alert } from 'react-native';

export default function EmergencyModal({ visible, onClose, onFirstAid }) {
  const handleCallAmbulance = async () => {
    try {
      const phoneNumber = 'tel:108';
      const supported = await Linking.canOpenURL(phoneNumber);
      if (supported) {
        await Linking.openURL(phoneNumber);
        onClose();
      } else {
        Alert.alert('Unable to open dialer', 'Please call 108 manually.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not initiate a call.');
    }
  };

  const handleCallEmergencyContact = () => {
    // For now, show a placeholder - in a real app, this would call a saved contact
    Alert.alert(
      'Emergency Contact',
      'This would call your saved emergency contact. Please add an emergency contact in settings.',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleFirstAid = () => {
    onClose();
    onFirstAid();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>🚨 Emergency</Text>
          <Text style={styles.subtitle}>What do you need?</Text>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.emergencyButton} onPress={handleCallAmbulance}>
              <Text style={styles.buttonIcon}>📞</Text>
              <Text style={styles.buttonText}>Call Ambulance (108)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyButton} onPress={handleCallEmergencyContact}>
              <Text style={styles.buttonIcon}>👨‍👩‍👧</Text>
              <Text style={styles.buttonText}>Call Emergency Contact</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyButton} onPress={handleFirstAid}>
              <Text style={styles.buttonIcon}>🆘</Text>
              <Text style={styles.buttonText}>Get First Aid Help</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>❌ Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#374151',
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  emergencyButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#6b7280',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginTop: 10,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

