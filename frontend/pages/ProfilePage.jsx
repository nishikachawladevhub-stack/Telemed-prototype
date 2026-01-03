import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function ProfilePage({ onBack, onEmergencyPress, onFooterNavigation }) {
  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
  };

  const handleMedicalInfo = () => {
    Alert.alert('Medical Information', 'Medical info management coming soon!');
  };

  const handleAppointments = () => {
    Alert.alert('Appointments', 'Appointment history coming soon!');
  };

  const handlePharmacyPreferences = () => {
    Alert.alert('Pharmacy Preferences', 'Pharmacy settings coming soon!');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.profile}</Text>
            <Text style={styles.sectionTitle}>Profile</Text>
          </View>
          
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatar}>AS</Text>
            </View>
            <Text style={styles.userName}>Aman Singh</Text>
            <Text style={styles.userStatus}>Patient ID: 12345</Text>
            <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoList}>
            <TouchableOpacity style={styles.infoItem} onPress={handleEditProfile}>
              <Text style={styles.infoIcon}>{icons.edit}</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Personal Information</Text>
                <Text style={styles.infoSubtitle}>Aman Singh, 25 years, Male, +91-98765-43210</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoItem} onPress={handleMedicalInfo}>
              <Text style={styles.infoIcon}>{icons.hospital}</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Medical Information</Text>
                <Text style={styles.infoSubtitle}>Blood Group: O+, Weight: 70kg, Height: 5'8", No known allergies</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoItem} onPress={handleAppointments}>
              <Text style={styles.infoIcon}>{icons.calendar}</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Appointment History</Text>
                <Text style={styles.infoSubtitle}>Last visit: Dr. Rajesh Kumar (General Medicine) - Dec 15, 2024</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoItem} onPress={handlePharmacyPreferences}>
              <Text style={styles.infoIcon}>{icons.pharmacy}</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Pharmacy Preferences</Text>
                <Text style={styles.infoSubtitle}>Preferred: Apollo Pharmacy, Sector 15, Noida</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>{icons.records}</Text>
              <Text style={styles.actionText}>Health Records</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>{icons.notification}</Text>
              <Text style={styles.actionText}>Notifications</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>{icons.settings}</Text>
              <Text style={styles.actionText}>Privacy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>{icons.phone}</Text>
              <Text style={styles.actionText}>Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerItem} onPress={() => onFooterNavigation('home')}>
            <Text style={styles.footerIcon}>{icons.home}</Text>
            <Text style={styles.footerText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => onFooterNavigation('help')}>
            <Text style={styles.footerIcon}>{icons.help}</Text>
            <Text style={styles.footerText}>Help</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.footerItem, styles.footerItemActive]}>
            <Text style={styles.footerIcon}>{icons.profile}</Text>
            <Text style={styles.footerText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => onFooterNavigation('settings')}>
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
    backgroundColor: colors.primary[600],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadows.md,
  },
  backButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.lg,
  },
  backButtonText: { 
    fontSize: typography.sizes.base, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.semibold 
  },
  headerTitle: { 
    fontSize: typography.sizes.xl, 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[50], 
    flex: 1, 
    textAlign: 'center' 
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.error,
    borderRadius: borderRadius.lg,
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
  content: { 
    flex: 1, 
    padding: spacing.xl 
  },
  section: { 
    marginBottom: spacing['3xl'] 
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionIcon: { 
    fontSize: typography.sizes['2xl'], 
    marginRight: spacing.md,
    color: colors.primary[600],
  },
  sectionTitle: { 
    fontSize: typography.sizes['2xl'], 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[800] 
  },
  profileCard: {
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.xl,
    padding: spacing['2xl'],
    alignItems: 'center',
    ...shadows.md,
    marginBottom: spacing.xl,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary[600],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  avatar: { 
    fontSize: typography.sizes['3xl'], 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[50] 
  },
  userName: { 
    fontSize: typography.sizes['2xl'], 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[800], 
    marginBottom: spacing.xs 
  },
  userStatus: { 
    fontSize: typography.sizes.base, 
    color: colors.neutral[600], 
    marginBottom: spacing.xl 
  },
  editButton: {
    backgroundColor: colors.primary[600],
    paddingVertical: spacing.md,
    paddingHorizontal: spacing['2xl'],
    borderRadius: borderRadius.lg,
  },
  editButtonText: { 
    color: colors.neutral[50], 
    fontWeight: typography.weights.semibold, 
    fontSize: typography.sizes.base 
  },
  infoList: { 
    backgroundColor: colors.neutral[50], 
    borderRadius: borderRadius.xl, 
    overflow: 'hidden',
    ...shadows.sm,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  infoIcon: { 
    fontSize: typography.sizes['2xl'], 
    marginRight: spacing.lg, 
    width: 30,
    color: colors.primary[600],
  },
  infoContent: { 
    flex: 1 
  },
  infoTitle: { 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[800], 
    marginBottom: spacing.xs 
  },
  infoSubtitle: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600] 
  },
  arrow: { 
    fontSize: typography.sizes.xl, 
    color: colors.neutral[400] 
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    width: '48%',
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  actionIcon: { 
    fontSize: typography.sizes['3xl'], 
    marginBottom: spacing.sm,
    color: colors.primary[600],
  },
  actionText: { 
    fontSize: typography.sizes.sm, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[700], 
    textAlign: 'center' 
  },
  
  // Footer Styles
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
  footerItem: { 
    alignItems: 'center' 
  },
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