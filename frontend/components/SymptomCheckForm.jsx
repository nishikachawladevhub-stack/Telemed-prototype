/**
 * @fileoverview The form where a user can enter their symptoms.
 * This component handles user input and triggers a submission event.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { translations } from '../utils/translations';

const SymptomCheckForm = ({ onSubmit, language = 'en' }) => {
  const [symptoms, setSymptoms] = useState('');

  // A simple function to get translations. In a full app, this would come from a global context.
  const getTranslation = (key) => {
    return translations[language][key] || translations['en'][key];
  };

  const handleSubmit = () => {
    if (symptoms.trim() === '') {
      // Use a custom UI for alerts since native alerts are not supported
      Alert.alert(
        "Input Required",
        "Please enter at least one symptom to check.",
        [{ text: "OK" }]
      );
      return;
    }
    // Call the onSubmit prop function with the symptoms
    if (onSubmit) {
      onSubmit(symptoms);
      // Clear the input after submission
      setSymptoms('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {getTranslation('symptomPage.subheading')}
      </Text>
      <TextInput
        style={styles.input}
        placeholder={getTranslation('symptomPage.placeholder')}
        value={symptoms}
        onChangeText={setSymptoms}
        multiline={true}
        placeholderTextColor="#9ca3af"
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {getTranslation('symptomPage.button')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heading: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    fontSize: 16,
    color: '#1f2937',
    marginBottom: 20,
    textAlignVertical: 'top', // For Android
  },
  button: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SymptomCheckForm;
