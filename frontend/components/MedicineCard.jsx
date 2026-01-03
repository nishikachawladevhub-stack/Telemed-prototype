/**
 * @fileoverview A component to display a single medicine's information,
 * including its stock status. This component is reusable and visually clear.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MedicineCard = ({ medicine }) => {
  if (!medicine) {
    return null;
  }

  // Determine the color and text for the stock status
  const getStockStatus = (stock) => {
    if (stock > 10) {
      return { text: 'In Stock', color: '#10b981' }; // Green
    } else if (stock > 0) {
      return { text: 'Low Stock', color: '#f59e0b' }; // Amber
    } else {
      return { text: 'Out of Stock', color: '#ef4444' }; // Red
    }
  };

  const status = getStockStatus(medicine.stock);

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{medicine.name}</Text>
      <Text style={styles.manufacturer}>{medicine.manufacturer}</Text>
      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Stock:</Text>
        <Text style={[styles.statusText, { color: status.color }]}>
          {status.text}
        </Text>
      </View>
      <Text style={styles.expiry}>Expiry: {medicine.expiryDate}</Text>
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
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  manufacturer: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  expiry: {
    fontSize: 12,
    color: '#9ca3af',
  },
});

export default MedicineCard;
