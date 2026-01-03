import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function PadInfoPage({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Sanitary Pads</Text>
        <TouchableOpacity style={styles.emergencyButton}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.lead}>Basics, usage tips, and when to change.</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Guidance</Text>
          <Text style={styles.item}>• Choose the right absorbency for your flow.</Text>
          <Text style={styles.item}>• Change every 4–6 hours or when saturated.</Text>
          <Text style={styles.item}>• Wrap and dispose hygienically. Do not flush.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.primary[50] 
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary[600],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadows.md,
  },
  backBtn: { 
    paddingVertical: spacing.xs, 
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.md,
  },
  backText: { 
    fontSize: typography.sizes.lg, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.extrabold 
  },
  title: { 
    fontSize: typography.sizes.lg, 
    fontWeight: typography.weights.extrabold, 
    color: colors.neutral[50] 
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.error,
    borderRadius: borderRadius.md,
  },
  emergencyIcon: {
    fontSize: typography.sizes.sm,
    color: colors.neutral[50],
    marginRight: spacing.xs,
  },
  emergencyText: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.bold 
  },
  body: { 
    padding: spacing.lg, 
    gap: spacing.md 
  },
  lead: { 
    color: colors.neutral[700],
    fontSize: typography.sizes.base,
  },
  card: { 
    backgroundColor: colors.neutral[50], 
    borderRadius: borderRadius.xl, 
    padding: spacing.md, 
    borderWidth: 1, 
    borderColor: colors.primary[200],
    ...shadows.sm,
  },
  cardTitle: { 
    fontWeight: typography.weights.extrabold, 
    color: colors.neutral[800], 
    marginBottom: spacing.sm,
    fontSize: typography.sizes.base,
  },
  item: { 
    color: colors.neutral[700], 
    marginTop: spacing.xs,
    fontSize: typography.sizes.sm,
  },
});


