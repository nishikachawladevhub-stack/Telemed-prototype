import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function PharmacyPage({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Nearest Pharmacy</Text>
        <TouchableOpacity style={styles.emergencyButton}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <Text style={styles.placeholder}>Coming soon: Map and nearby pharmacies.</Text>
      </View>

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
    fontSize: typography.sizes.base, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.bold 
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
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: spacing.lg 
  },
  placeholder: { 
    color: colors.neutral[600], 
    textAlign: 'center',
    fontSize: typography.sizes.base,
  },
  footerContainer: {
    borderTopWidth: 1,
    borderColor: colors.primary[300],
    backgroundColor: colors.primary[700],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  footerItem: { alignItems: 'center' },
  footerItemActive: { 
    backgroundColor: colors.primary[800], 
    borderRadius: borderRadius['2xl'], 
    paddingHorizontal: spacing.md, 
    paddingVertical: spacing.sm 
  },
  footerIcon: { 
    fontSize: typography.sizes.lg, 
    color: colors.neutral[50], 
    marginBottom: spacing.xs 
  },
  footerText: { 
    fontSize: typography.sizes.xs, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[50] 
  },
});


