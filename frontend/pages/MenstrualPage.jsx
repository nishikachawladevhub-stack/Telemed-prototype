import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, Alert } from 'react-native';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function MenstrualPage({ onBack, onNavigate, onEmergencyPress }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTip, setSelectedTip] = useState(null);
  const [doctorsModalVisible, setDoctorsModalVisible] = useState(false);

  const femaleDoctors = [
    {
      id: 1,
      name: 'Dr. Megha Garg',
      specialization: 'Gynecology and Obstetrics',
      availability: 'Available Now',
      languages: ['Hindi', 'English', 'Punjabi'],
      phone: '+91-98765-43210'
    },
    {
      id: 2,
      name: 'Dr. Indira Devi',
      specialization: 'Gynecology',
      availability: 'Available in 2 hours',
      languages: ['Hindi', 'English'],
      phone: '+91-98765-43211'
    },
    {
      id: 3,
      name: 'Dr. Kavitha Kovi',
      specialization: 'Reproductive Health Expert',
      availability: 'Available Tomorrow',
      languages: ['Hindi', 'English', 'Gujarati'],
      phone: '+91-98765-43212'
    },
    {
      id: 4,
      name: 'Dr. Reena Bansal',
      specialization: 'Women\'s Health Expert',
      availability: 'Available Now',
      languages: ['Hindi', 'English', 'Telugu'],
      phone: '+91-98765-43213'
    }
  ];

  const tipData = {
    track: {
      title: "Track Your Period",
      content: [
        "Write down the day your period starts, how long it lasts, and how heavy it is.",
        "Note cramps, tiredness, or mood changes.",
        "This helps you know your next period and notice problems early."
      ]
    },
    hydrate: {
      title: "Drink Water",
      content: [
        "Drink 7–8 glasses of clean water every day.",
        "Water helps reduce tiredness, cramps, and bloating from blood loss."
      ]
    },
    clean: {
      title: "Keep Hands Clean",
      content: [
        "Wash hands with soap before and after changing pads or cloths.",
        "This stops germs and prevents infections."
      ]
    },
    gentle: {
      title: "Gentle Care",
      content: [
        "Use soft, unscented pads or cloths.",
        "Wash your private area with warm water only.",
        "Change pads or cloths often to stay healthy and comfortable."
      ]
    }
  };

  const handleTipPress = (tipKey) => {
    setSelectedTip(tipData[tipKey]);
    setModalVisible(true);
  };

  const handleConsultDoctor = () => {
    setDoctorsModalVisible(true);
  };

  const handleScheduleCall = (doctor) => {
    Alert.alert(
      'Feature Coming Soon',
      'Schedule call functionality will be available soon. Stay tuned!',
      [{ text: 'OK', style: 'default' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Menstrual Hygiene</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <FontAwesome5 name="heart" size={20} color="#0ea5e9" solid />
          </View>
          <View>
            <Text style={styles.heroTitle}>Your Health Matters</Text>
            <Text style={styles.heroSubtitle}>Complete guide to menstrual health and hygiene</Text>
          </View>
        </View>

        {/* Essential Tips */}
        <Text style={styles.sectionTitle}>Essential Tips</Text>
        <View style={styles.tipsGrid}>
          <TipPill label="Track Cycle" onPress={() => handleTipPress('track')} renderIcon={() => (
            <FontAwesome5 name="calendar-alt" size={12} color="#374151" />
          )} />
          <TipPill label="Stay Hydrated" onPress={() => handleTipPress('hydrate')} renderIcon={() => (
            <MaterialCommunityIcons name="cup-water" size={14} color="#374151" />
          )} />
          <TipPill label="Clean Hands" onPress={() => handleTipPress('clean')} renderIcon={() => (
            <FontAwesome5 name="hands-wash" size={12} color="#374151" />
          )} />
          <TipPill label="Gentle Care" onPress={() => handleTipPress('gentle')} renderIcon={() => (
            <FontAwesome5 name="leaf" size={12} color="#374151" />
          )} />
        </View>

        {/* Hygiene Products */}
        <Text style={styles.sectionTitle}>Hygiene Products</Text>
        <View style={styles.listCard}>
          <ListRow
            title="Sanitary Pads"
            subtitle="Change every 4–6 hours"
            onPress={() => onNavigate?.('pads')}
            renderIcon={() => <FontAwesome5 name="band-aid" size={18} color="#0f172a" />}
          />
          <ListDivider />
          <ListRow
            title="Menstrual Cup"
            subtitle="Eco-friendly option"
            onPress={() => onNavigate?.('cup')}
            renderIcon={() => <MaterialCommunityIcons name="cup-heart" size={20} color="#db2777" />}
          />
          <ListDivider />
          <ListRow
            title="Period Underwear"
            subtitle="Comfortable protection"
            onPress={() => onNavigate?.('underwear')}
            renderIcon={() => <MaterialCommunityIcons name="underwear-outline" size={20} color="#0f172a" />}
          />
        </View>

        {/* Health Reminders */}
        <Text style={styles.sectionTitle}>Health Reminders</Text>
        <View style={styles.remindersCard}>
          <Text style={styles.remindersTitle}>Daily Care Tips</Text>
          <View style={styles.reminderItem}><Bullet />
            <Text style={styles.reminderText}>Change products regularly</Text></View>
          <View style={styles.reminderItem}><Bullet />
            <Text style={styles.reminderText}>Maintain personal hygiene</Text></View>
          <View style={styles.reminderItem}><Bullet />
            <Text style={styles.reminderText}>Eat nutritious food</Text></View>
          <View style={styles.reminderItem}><Bullet />
            <Text style={styles.reminderText}>Get adequate rest</Text></View>
        </View>

        {/* CTA - Red Consult Section */}
        <View style={styles.helpCard}>
          <Text style={styles.helpText}>Need Help? Consult with our Female healthcare experts</Text>
          <TouchableOpacity style={styles.ctaBtn} onPress={handleConsultDoctor}>
            <Text style={styles.ctaBtnText}>Contact Doctor</Text>
          </TouchableOpacity>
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

      {/* Modal for Tips */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedTip?.title}</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              {selectedTip?.content.map((item, index) => (
                <View key={index} style={styles.modalItem}>
                  <Text style={styles.modalBullet}>•</Text>
                  <Text style={styles.modalText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* Female Doctors Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={doctorsModalVisible}
        onRequestClose={() => setDoctorsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.doctorsModalContent}>
            <View style={styles.doctorsModalHeader}>
              <Text style={styles.doctorsModalTitle}>Female Healthcare Experts</Text>
              <TouchableOpacity
                onPress={() => setDoctorsModalVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.doctorsModalBody}>
              {femaleDoctors.map((doctor) => (
                <View key={doctor.id} style={styles.doctorCard}>
                  <View style={styles.doctorInfo}>
                    <View style={styles.doctorDetails}>
                      <Text style={styles.doctorName}>{doctor.name}</Text>
                      <Text style={styles.doctorSpecialization}>{doctor.specialization}</Text>
                      <Text style={styles.doctorAvailability}>{doctor.availability}</Text>
                      <Text style={styles.doctorLanguages}>Languages: {doctor.languages.join(', ')}</Text>
                      <Text style={styles.doctorPhone}>📞 {doctor.phone}</Text>
                    </View>
                  </View>
                  <View style={styles.doctorActions}>
                    <TouchableOpacity 
                      style={styles.scheduleButton}
                      onPress={() => handleScheduleCall(doctor)}
                    >
                      <Text style={styles.scheduleButtonText}>Schedule Call</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const TipPill = ({ label, renderIcon, onPress }) => (
  <TouchableOpacity style={styles.tipPill} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.tipIcon}>{renderIcon?.()}</View>
    <Text style={styles.tipLabel}>{label}</Text>
  </TouchableOpacity>
);

const ListRow = ({ title, subtitle, onPress, renderIcon }) => (
  <TouchableOpacity style={styles.listRow} onPress={onPress} activeOpacity={0.85}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      {renderIcon?.()}
      <View>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>
    </View>
    <Text style={styles.rowChevron}>›</Text>
  </TouchableOpacity>
);

const ListDivider = () => <View style={styles.listDivider} />;

const Bullet = () => <Text style={styles.bullet}>•</Text>;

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
  scrollBody: { padding: 16, gap: 14 },

  heroCard: {
    backgroundColor: '#e0f2fe',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconText: { fontSize: 18, color: '#0ea5e9', fontWeight: '900' },
  heroTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  heroSubtitle: { fontSize: 12, color: '#334155', marginTop: 2 },

  sectionTitle: { fontSize: 14, fontWeight: '800', color: '#0f172a', marginTop: 4 },
  tipsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tipPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8fafc', // Light grey background
    borderRadius: 12, // Normal rounded corners
    borderWidth: 1,
    borderColor: '#e2e8f0', // Light grey border
    elevation: 2, // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tipIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e2e8f0', // Light grey background
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  tipLabel: { fontWeight: '600', color: '#374151', fontSize: 13 },

  listCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  listRow: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  rowSubtitle: { fontSize: 11, color: '#475569', marginTop: 2 },
  rowChevron: { fontSize: 22, color: '#94a3b8', marginLeft: 12 },
  listDivider: { height: StyleSheet.hairlineWidth, backgroundColor: '#e5e7eb', marginHorizontal: 12 },

  remindersCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  remindersTitle: { fontWeight: '900', color: '#0f172a', marginBottom: 8 },
  reminderItem: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  bullet: { marginRight: 8, color: '#0ea5e9', fontSize: 16 },
  reminderText: { color: '#334155', fontSize: 13 },

  // Red Consult Section
  helpCard: {
    backgroundColor: '#fee2e2',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#fecaca',
    alignItems: 'center',
    gap: 10,
  },
  helpText: {
    color: '#991b1b',
    fontWeight: '700',
    textAlign: 'center',
  },
  ctaBtn: {
    backgroundColor: '#ef4444',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    elevation: 2,
  },
  ctaBtnText: {
    color: '#ffffff',
    fontWeight: '800',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 0,
    width: '100%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    flex: 1,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#6b7280',
    fontWeight: '600',
  },
  modalBody: {
    padding: 20,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  modalBullet: {
    fontSize: 16,
    color: '#0ea5e9',
    marginRight: 12,
    marginTop: 2,
  },
  modalText: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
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

  // Female Doctors Modal Styles
  doctorsModalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 0,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  doctorsModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  doctorsModalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    flex: 1,
  },
  doctorsModalBody: {
    padding: 20,
  },
  doctorCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  doctorInfo: { marginBottom: 12 },
  doctorDetails: { flex: 1 },
  doctorName: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 4 },
  doctorSpecialization: { fontSize: 14, color: '#6b7280', marginBottom: 6 },
  doctorAvailability: { fontSize: 12, color: '#10b981', fontWeight: '600', marginBottom: 2 },
  doctorLanguages: { fontSize: 11, color: '#6b7280', marginBottom: 2 },
  doctorPhone: { fontSize: 11, color: '#6b7280' },
  doctorActions: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  scheduleButton: { backgroundColor: '#2f6f96', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  scheduleButtonText: { color: 'white', fontSize: 14, fontWeight: '600' },
});
