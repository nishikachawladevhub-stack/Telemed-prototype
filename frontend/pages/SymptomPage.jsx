/**
 * @fileoverview Clean AI Symptom Checker Page
 * Simple, direct design with Hindi heading and blue button.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function AISymptomPage({ onBack, onEmergencyPress }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const onCheck = () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    // Mock AI result
    setTimeout(() => {
      const r = {
        probableCondition: input.toLowerCase().includes('cough') || input.toLowerCase().includes('खांसी')
          ? 'Common Cold / सामान्य सर्दी'
          : 'General Fatigue / सामान्य थकान',
        advice: 'Rest, hydrate well, and monitor symptoms. Visit a doctor if symptoms persist.',
        suggestedMedicines: input.toLowerCase().includes('cough') || input.toLowerCase().includes('खांसी')
          ? ['Paracetamol 500mg', 'Cough Syrup']
          : ['ORS', 'Paracetamol 500mg'],
      };
      setResult(r);
      setLoading(false);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Symptom Checker</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {/* Input card */}
        <View style={styles.card}>
          <TextInput
            placeholder="Enter your symptoms (e.g., fever, cough, headache)"
            value={input}
            onChangeText={setInput}
            multiline
            style={styles.input}
          />

          <TouchableOpacity style={styles.button} onPress={onCheck} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Check Symptoms</Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2f6f96" />
            <Text style={styles.loadingText}>Please wait...</Text>
          </View>
        )}

        {result && !loading && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Suggestion</Text>
            <Text style={styles.resultLine}>
              <Text style={styles.label}>Condition:</Text> {result.probableCondition}
            </Text>
            <Text style={styles.resultLine}>
              <Text style={styles.label}>Advice:</Text> {result.advice}
            </Text>
            <Text style={styles.resultLine}>
              <Text style={styles.label}>Medicines:</Text> {result.suggestedMedicines.join(', ')}
            </Text>
            <Text style={styles.disclaimer}>
              <Text style={styles.disclaimerLabel}>Disclaimer:</Text>“This AI tool gives information only — not a medical diagnosis. Always consult a doctor for advice.”
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>{icons.home}</Text>
            <Text style={styles.footerText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>{icons.help}</Text>
            <Text style={styles.footerText}>Help</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>{icons.profile}</Text>
            <Text style={styles.footerText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>{icons.settings}</Text>
            <Text style={styles.footerText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dbeafe' },

  // HEADER
  header: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  backButtonText: { fontSize: 16, color: 'white', fontWeight: '600' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: 'white', flex: 1, textAlign: 'center' },
  emergencyButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ef4444',
    borderRadius: 8,
  },
  emergencyText: { fontSize: 14, color: 'white', fontWeight: '700' },

  // BODY
  body: {
    padding: 20,
    paddingBottom: 40,
  },

  // Hindi heading
  hindiHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 20,
  },

  // INPUT CARD
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    minHeight: 80,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2f6f96', // blue button
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  loadingContainer: { alignItems: 'center', marginTop: 16 },
  loadingText: { marginTop: 8, color: '#4b5563' },

  // RESULT CARD
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginBottom: 8, textAlign: 'center' },
  resultLine: { fontSize: 14, color: '#374151', marginBottom: 6 },
  label: { fontWeight: 'bold' },
  disclaimer: { 
    fontSize: 12, 
    color: '#6b7280', 
    fontStyle: 'italic', 
    textAlign: 'center', 
    marginTop: 12, 
    paddingTop: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#e5e7eb',
    lineHeight: 16
  },
  disclaimerLabel: { 
    fontWeight: 'bold', 
    color: '#374151' 
  },
  footerContainer: {
    borderTopWidth: 1,
    borderColor: '#93c5fd',
    backgroundColor: '#2f6f96',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  footerItem: { alignItems: 'center' },
  footerItemActive: { backgroundColor: '#1e3a8a', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  footerIcon: { fontSize: 18, color: '#ffffff', marginBottom: 2 },
  footerText: { fontSize: 11, fontWeight: '600', color: '#ffffff' },
});
