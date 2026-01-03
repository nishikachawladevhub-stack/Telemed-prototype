/**
 * @fileoverview A component to display a single patient's health record.
 * This component is designed to be reusable and display record details clearly.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PatientRecordItem = ({ record }) => {
  if (!record) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Date: {record.date}</Text>
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Diagnosis:</Text>
        <Text style={styles.value}>{record.diagnosis}</Text>
      </View>
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Prescription:</Text>
        <Text style={styles.value}>{record.prescription}</Text>
      </View>
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Doctor:</Text>
        <Text style={styles.value}>{record.doctor}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1f2937',
  },
  detailContainer: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  label: {
    fontWeight: '600',
    color: '#4b5563',
    marginRight: 8,
  },
  value: {
    flex: 1,
    color: '#374151',
  },
});

export default PatientRecordItem;