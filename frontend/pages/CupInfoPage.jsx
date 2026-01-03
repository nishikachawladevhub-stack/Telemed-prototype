import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function CupInfoPage({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Menstrual Cup</Text>
        <TouchableOpacity style={styles.emergencyButton}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        
        {/* What is it Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is it?</Text>
          <View style={styles.card}>
            <Text style={styles.description}>
              A menstrual cup is a small, soft cup that women wear inside their body during periods. 
              It collects the blood instead of soaking it like pads or cloth. You can wash it and use it again for many years.
            </Text>
          </View>
        </View>

        {/* How to use Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to use</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Step-by-Step Insertion & Removal</Text>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>1.</Text>
              <Text style={styles.stepText}>Wash your hands and sterilize your cup. Find a comfortable position.</Text>
            </View>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>2.</Text>
              <Text style={styles.stepText}>Fold the cup in half to create a C-fold or punch-down fold, making it smaller and easier to insert.</Text>
            </View>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>3.</Text>
              <Text style={styles.stepText}>Gently insert the folded cup into your vagina, aiming towards your tailbone. Release the fold once it's fully inside. It should pop open and create a seal.</Text>
            </View>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>4.</Text>
              <Text style={styles.stepText}>Gently tug on the stem. If you feel resistance, the seal has formed. You can also run a finger around the base of the cup to ensure it's fully open.</Text>
            </View>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>5.</Text>
              <Text style={styles.stepText}>Wash your hands. Squat or sit on the toilet, bearing down gently with your pelvic muscles. Reach for the stem, pinch the base of the cup to break the seal, and gently pull it out.</Text>
            </View>
            
            <View style={styles.step}>
              <Text style={styles.stepNumber}>6.</Text>
              <Text style={styles.stepText}>Empty the contents into the toilet, rinse the cup with cold water, wash with mild soap, and then reinsert or store.</Text>
            </View>
          </View>
        </View>

        {/* See Video Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>See video</Text>
          <TouchableOpacity style={styles.videoCard}>
            <View style={styles.videoPlaceholder}>
              <MaterialIcons name="play-circle-filled" size={60} color="#0ea5e9" />
            </View>
            <Text style={styles.videoText}>Watch for a visual demonstration</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  backBtn: { paddingVertical: 6, paddingHorizontal: 8 },
  backText: { fontSize: 18, color: '#0ea5e9', fontWeight: '800' },
  title: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  body: { padding: 16, gap: 16 },
  
  section: { gap: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  
  card: { 
    backgroundColor: '#ffffff', 
    borderRadius: 14, 
    padding: 16, 
    borderWidth: 1, 
    borderColor: '#e5e7eb' 
  },
  cardTitle: { 
    fontWeight: '800', 
    color: '#0f172a', 
    marginBottom: 16,
    fontSize: 15 
  },
  
  description: { 
    color: '#334155', 
    fontSize: 14,
    lineHeight: 20 
  },
  
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0ea5e9',
    marginRight: 12,
    marginTop: 2,
    minWidth: 20,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  
  videoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    gap: 12,
  },
  videoPlaceholder: {
    width: 120,
    height: 80,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoText: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    fontWeight: '600',
  },
});


