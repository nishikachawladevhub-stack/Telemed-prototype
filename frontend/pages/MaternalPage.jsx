import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function MaternalPage({ onBack, onEmergencyPress }) {
  const handleViewArticles = () => {
    Alert.alert('Feature Coming Soon', 'Detailed articles will be available soon!');
  };

  const handleTrackAppointments = () => {
    Alert.alert('Feature Coming Soon', 'Appointment tracking will be available soon!');
  };

  const handleDownloadSchedule = () => {
    Alert.alert('Feature Coming Soon', 'Vaccination schedule download will be available soon!');
  };

  const handleSetReminders = () => {
    Alert.alert('Feature Coming Soon', 'Vaccination reminders will be available soon!');
  };

  const handleReadGuide = () => {
    Alert.alert('Feature Coming Soon', 'Breastfeeding guide will be available soon!');
  };

  const handleWatchVideos = () => {
    Alert.alert('Feature Coming Soon', 'Instructional videos will be available soon!');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Maternal and Child Care</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Prenatal Care Guide */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{icons.maternal}</Text>
            <Text style={styles.cardTitle}>Prenatal Care Guide</Text>
          </View>
          <Text style={styles.cardDescription}>
            Comprehensive guidance on pregnancy health, nutrition, and preparation for childbirth. 
            Stay informed with weekly updates and expert advice.
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={handleViewArticles}>
              <Text style={styles.buttonIcon}>{icons.document}</Text>
              <Text style={styles.buttonText}>View Detailed Articles</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleTrackAppointments}>
              <Text style={styles.buttonIcon}>📅</Text>
              <Text style={styles.buttonText}>Track Appointments</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Childhood Vaccination Schedule */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{icons.vaccination}</Text>
            <Text style={styles.cardTitle}>Childhood Vaccination Schedule</Text>
          </View>
          <Text style={styles.cardDescription}>
            Access up-to-date vaccination schedules for infants and children. 
            Essential information to keep your child healthy and protected.
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={handleDownloadSchedule}>
              <Text style={styles.buttonIcon}>⬇️</Text>
              <Text style={styles.buttonText}>Download Schedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleSetReminders}>
              <Text style={styles.buttonIcon}>🔔</Text>
              <Text style={styles.buttonText}>Set Reminders</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Breastfeeding Support & Tips */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{icons.breastfeeding}</Text>
            <Text style={styles.cardTitle}>Breastfeeding Support & Tips</Text>
          </View>
          <Text style={styles.cardDescription}>
            Expert advice on latching, milk supply, common challenges, and nutritional benefits 
            for both mother and baby. Find comfort and guidance.
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={handleReadGuide}>
              <Text style={styles.buttonIcon}>{icons.document}</Text>
              <Text style={styles.buttonText}>Read Our Guide</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleWatchVideos}>
              <Text style={styles.buttonIcon}>{icons.arrowRight}</Text>
              <Text style={styles.buttonText}>Watch Instructional Videos</Text>
            </TouchableOpacity>
          </View>
        </View>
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
          <TouchableOpacity style={[styles.footerItem, styles.footerItemActive]}>
            <Text style={styles.footerIcon}>{icons.maternal}</Text>
            <Text style={styles.footerText}>Maternal</Text>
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
  
  // Card Styles
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardIcon: {
    fontSize: 32,
    marginRight: 16,
    color: '#3b82f6',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    flex: 1,
  },
  cardDescription: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
    marginBottom: 20,
  },
  
  // Button Styles
  buttonContainer: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  buttonIcon: {
    fontSize: 20,
    marginRight: 12,
    color: '#3b82f6',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    flex: 1,
  },
  
  // Footer Styles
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


