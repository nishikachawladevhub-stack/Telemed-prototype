import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function RecordsPage({ onBack, onEmergencyPress }) {
  const [language] = useState('en');

  // Recent Visits Data
  const recentVisits = [
    {
      id: 1,
      title: 'General Medicine Consultation',
      doctor: 'Dr. Rajesh Kumar, General Medicine',
      date: 'December 15, 2024',
      status: 'Completed',
      statusColor: '#10b981'
    }
  ];

  // Ongoing Prescriptions Data
  const ongoingPrescriptions = [
    {
      id: 2,
      name: 'Paracetamol 500mg',
      dosage: '1 tablet every 6 hours as needed',
      date: 'December 15, 2024',
      status: 'Active',
      statusColor: '#3b82f6',
      condition: 'Fever and Body Aches'
    },
    {
      id: 3,
      name: 'Ibuprofen 400mg',
      dosage: '1 tablet twice daily after meals',
      date: 'December 15, 2024',
      status: 'Active',
      statusColor: '#3b82f6',
      condition: 'Inflammation and Pain Relief'
    },
    {
      id: 4,
      name: 'Cetirizine 10mg',
      dosage: '1 tablet once daily at bedtime',
      date: 'December 15, 2024',
      status: 'Active',
      statusColor: '#3b82f6',
      condition: 'Allergic Rhinitis'
    },
    {
      id: 5,
      name: 'Amoxicillin 500mg',
      dosage: '1 capsule three times daily',
      date: 'December 15, 2024',
      status: 'Active',
      statusColor: '#3b82f6',
      condition: 'Bacterial Infection'
    }
  ];

  // Diagnostic Reports Data
  const diagnosticReports = [
    {
      id: 1,
      title: 'Complete Blood Count (CBC)',
      description: 'Hemoglobin: 14.2 g/dL, WBC: 8,500/μL, Platelets: 250,000/μL',
      date: 'December 15, 2024',
      status: 'Reviewed',
      statusColor: '#10b981'
    },
    {
      id: 2,
      title: 'Chest X-Ray',
      description: 'Clear lung fields, no acute findings',
      date: 'December 15, 2024',
      status: 'Reviewed',
      statusColor: '#10b981'
    },
    {
      id: 3,
      title: 'Throat Swab Culture',
      description: 'Positive for Streptococcus pyogenes',
      date: 'December 15, 2024',
      status: 'Reviewed',
      statusColor: '#10b981'
    }
  ];

  const handleUploadRecord = () => {
    Alert.alert('Upload Record', 'Upload new medical record functionality would be implemented here.');
  };

  const handleShareData = () => {
    Alert.alert('Share Data', 'Share medical data functionality would be implemented here.');
  };


  const handleViewAll = (section) => {
    Alert.alert('View All', 'This is all for now. More records will be added soon!');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medical Records</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyButtonText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadRecord}>
            <Text style={styles.uploadIcon}>{icons.upload}</Text>
            <Text style={styles.uploadText}>Upload New Record</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shareButton} onPress={handleShareData}>
            <Text style={styles.shareIcon}>{icons.share}</Text>
            <Text style={styles.shareText}>Share Medical Data</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Visits Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Visits</Text>
            <TouchableOpacity onPress={() => handleViewAll('visits')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {recentVisits.map((visit) => (
            <View key={visit.id} style={styles.visitItem}>
              <Text style={styles.visitIcon}>{icons.calendar}</Text>
              <View style={styles.visitContent}>
                <Text style={styles.visitTitle}>{visit.title}</Text>
                <View style={styles.visitStatusRow}>
                  <View style={[styles.statusBadge, { backgroundColor: visit.statusColor }]}>
                    <Text style={styles.statusText}>{visit.status}</Text>
                  </View>
                </View>
                <Text style={styles.visitDoctor}>{visit.doctor}</Text>
                <Text style={styles.visitDate}>{visit.date}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Ongoing Prescriptions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ongoing Prescriptions</Text>
          
          {ongoingPrescriptions.map((prescription) => (
            <View key={prescription.id} style={styles.prescriptionItem}>
              <Text style={styles.prescriptionIcon}>{icons.prescription}</Text>
              <View style={styles.prescriptionContent}>
                <Text style={styles.prescriptionName}>{prescription.name}</Text>
                <View style={styles.prescriptionStatusRow}>
                  <View style={[styles.statusBadge, { backgroundColor: prescription.statusColor }]}>
                    <Text style={styles.statusText}>{prescription.status}</Text>
                  </View>
                </View>
                <Text style={styles.prescriptionDosage}>Dosage: {prescription.dosage}</Text>
                <Text style={styles.prescriptionCondition}>{prescription.condition}</Text>
                <Text style={styles.prescriptionDate}>{prescription.date}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Diagnostic Reports Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diagnostic Reports</Text>
          
          {diagnosticReports.map((report) => (
            <View key={report.id} style={styles.reportItem}>
              <Text style={styles.reportIcon}>{icons.document}</Text>
              <View style={styles.reportContent}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <View style={styles.reportStatusRow}>
                  <View style={[styles.statusBadge, { backgroundColor: report.statusColor }]}>
                    <Text style={styles.statusText}>{report.status}</Text>
                  </View>
                </View>
                <Text style={styles.reportDescription}>{report.description}</Text>
                <Text style={styles.reportDate}>{report.date}</Text>
              </View>
            </View>
          ))}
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
    backgroundColor: colors.error,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  emergencyIcon: {
    fontSize: typography.sizes.xs,
    color: colors.neutral[50],
    marginRight: spacing.xs,
  },
  emergencyButtonText: { 
    color: colors.neutral[50], 
    fontWeight: typography.weights.bold, 
    fontSize: typography.sizes.xs 
  },
  scrollView: { flex: 1 },
  actionButtons: { 
    padding: spacing.xl, 
    gap: spacing.md 
  },
  uploadButton: {
    backgroundColor: colors.primary[600],
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    ...shadows.sm,
  },
  uploadIcon: { 
    fontSize: typography.sizes.xl, 
    marginRight: spacing.sm,
    color: colors.neutral[50],
  },
  uploadText: { 
    color: colors.neutral[50], 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold 
  },
  shareButton: {
    backgroundColor: colors.neutral[50],
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.primary[200],
    justifyContent: 'center',
    ...shadows.sm,
  },
  shareIcon: { 
    fontSize: typography.sizes.xl, 
    marginRight: spacing.sm,
    color: colors.primary[600],
  },
  shareText: { 
    color: colors.neutral[700], 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold 
  },
  section: { 
    backgroundColor: colors.neutral[50], 
    marginTop: spacing.sm, 
    paddingHorizontal: spacing.xl, 
    paddingVertical: spacing.lg,
    ...shadows.sm,
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: spacing.lg 
  },
  sectionTitle: { 
    fontSize: typography.sizes.lg, 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[700], 
    marginBottom: spacing.lg 
  },
  viewAllText: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600] 
  },
  visitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  visitIcon: { 
    fontSize: typography.sizes.xl, 
    marginRight: spacing.md, 
    marginTop: spacing.xs,
    color: colors.primary[600],
  },
  visitContent: { flex: 1 },
  visitTitle: { 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[700], 
    marginBottom: spacing.xs 
  },
  visitStatusRow: { marginBottom: spacing.xs },
  visitDoctor: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600], 
    marginBottom: spacing.xs 
  },
  visitDate: { 
    fontSize: typography.sizes.xs, 
    color: colors.neutral[500] 
  },
  prescriptionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  prescriptionIcon: { 
    fontSize: typography.sizes.xl, 
    marginRight: spacing.md, 
    marginTop: spacing.xs,
    color: colors.primary[600],
  },
  prescriptionContent: { flex: 1 },
  prescriptionName: { 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[700], 
    marginBottom: spacing.xs 
  },
  prescriptionStatusRow: { marginBottom: spacing.xs },
  prescriptionDosage: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600], 
    marginBottom: spacing.xs 
  },
  prescriptionCondition: { 
    fontSize: typography.sizes.xs, 
    color: colors.neutral[500], 
    marginBottom: spacing.xs 
  },
  prescriptionDate: { 
    fontSize: typography.sizes.xs, 
    color: colors.neutral[500] 
  },
  reportItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  reportIcon: { 
    fontSize: typography.sizes.xl, 
    marginRight: spacing.md, 
    marginTop: spacing.xs,
    color: colors.primary[600],
  },
  reportContent: { flex: 1 },
  reportTitle: { 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[700], 
    marginBottom: spacing.xs 
  },
  reportStatusRow: { marginBottom: spacing.xs },
  reportDescription: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600], 
    marginBottom: spacing.xs 
  },
  reportDate: { 
    fontSize: typography.sizes.xs, 
    color: colors.neutral[500] 
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
    alignSelf: 'flex-start',
  },
  statusText: { 
    color: colors.neutral[50], 
    fontSize: typography.sizes.xs, 
    fontWeight: typography.weights.semibold 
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
