import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, Alert } from 'react-native';

export default function ConsultationsPage({ onBack, showFemaleDoctors = false, onEmergencyPress }) {
  const [prescriptionModal, setPrescriptionModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  const femaleDoctors = [
    {
      id: 1,
      date: 'Available Now',
      doctorName: 'Dr. Priya Sharma',
      type: 'Gynecologist',
      status: 'Available',
      statusColor: '#10b981',
      specialization: 'Women\'s Health Specialist',
      languages: ['Hindi', 'English', 'Punjabi']
    },
    {
      id: 2,
      date: 'Available in 2 hours',
      doctorName: 'Dr. Kavita Singh',
      type: 'Obstetrician & Gynecologist',
      status: 'Available',
      statusColor: '#10b981',
      specialization: 'Reproductive Health',
      languages: ['Hindi', 'English']
    },
    {
      id: 3,
      date: 'Available Tomorrow',
      doctorName: 'Dr. Anjali Mehta',
      type: 'Women\'s Health Specialist',
      status: 'Available',
      statusColor: '#10b981',
      specialization: 'Menstrual Health',
      languages: ['Hindi', 'English', 'Gujarati']
    },
    {
      id: 4,
      date: 'Available Now',
      doctorName: 'Dr. Sunita Reddy',
      type: 'Reproductive Health',
      status: 'Available',
      statusColor: '#10b981',
      specialization: 'Gynecology',
      languages: ['Hindi', 'English', 'Telugu']
    }
  ];

  const pastConsultations = [
    {
      id: 1,
      date: 'Oct 26, 2023',
      doctorName: 'Dr. Manpreet Kaur',
      type: 'Online Consultation',
      status: 'Completed',
      statusColor: '#10b981',
      prescription: {
        medicines: [
          { name: 'Paracetamol 500mg', dosage: '1 tablet', frequency: 'Twice daily', duration: '5 days' },
          { name: 'Amoxicillin 250mg', dosage: '1 capsule', frequency: 'Three times daily', duration: '7 days' },
          { name: 'Cetirizine 10mg', dosage: '1 tablet', frequency: 'Once daily', duration: '3 days' }
        ],
        instructions: 'Take medicines after meals. Complete the full course of antibiotics. Avoid alcohol during treatment.',
        followUp: 'Follow up in 1 week if symptoms persist.'
      }
    },
    {
      id: 2,
      date: 'Sep 15, 2023',
      doctorName: 'Dr. Harjit Singh',
      type: 'Offline Consultation',
      status: 'Completed',
      statusColor: '#10b981',
      prescription: {
        medicines: [
          { name: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'Three times daily', duration: '3 days' },
          { name: 'Omeprazole 20mg', dosage: '1 capsule', frequency: 'Once daily', duration: '14 days' }
        ],
        instructions: 'Take Ibuprofen with food to avoid stomach upset. Take Omeprazole 30 minutes before breakfast.',
        followUp: 'Schedule follow-up appointment in 2 weeks.'
      }
    },
    {
      id: 3,
      date: 'Aug 01, 2023',
      doctorName: 'Dr. Rajiv Mehra',
      type: 'Online Consultation',
      status: 'Upcoming',
      statusColor: '#3b82f6',
      prescription: null
    },
    {
      id: 4,
      date: 'Jul 20, 2023',
      doctorName: 'Dr. Simranjit Kaur',
      type: 'Offline Consultation',
      status: 'Completed',
      statusColor: '#10b981',
      prescription: {
        medicines: [
          { name: 'Metformin 500mg', dosage: '1 tablet', frequency: 'Twice daily', duration: '30 days' },
          { name: 'Vitamin D3 1000 IU', dosage: '1 tablet', frequency: 'Once daily', duration: '60 days' }
        ],
        instructions: 'Take Metformin with meals. Regular blood sugar monitoring required. Take Vitamin D3 with breakfast.',
        followUp: 'Blood test in 3 months. Regular follow-up every 3 months.'
      }
    }
  ];

  // Sort consultations: upcoming first
  const sortedConsultations = [
    ...pastConsultations.filter(c => c.status === 'Upcoming'),
    ...pastConsultations.filter(c => c.status === 'Completed')
  ];

  const handleScheduleOnline = () => {
    Alert.alert(
      'Feature Coming Soon',
      'Online consultation scheduling will be available soon. Stay tuned!',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleScheduleOffline = () => {
    Alert.alert(
      'Feature Coming Soon',
      'Offline consultation scheduling will be available soon. Stay tuned!',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleViewAll = () => {
    console.log('View All Consultations');
  };

  const handleConsultationPress = (consultation) => {
    console.log('Consultation pressed:', consultation);
  };


  const handlePrescriptionPress = (consultation) => {
    if (consultation.prescription) {
      setSelectedPrescription(consultation);
      setPrescriptionModal(true);
    } else {
      Alert.alert('No Prescription', 'No prescription available for this consultation.');
    }
  };

  const closePrescriptionModal = () => {
    setPrescriptionModal(false);
    setSelectedPrescription(null);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctor Consultations</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyButtonText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Female Doctors Section - Only show when accessed from menstrual hygiene */}
        {showFemaleDoctors && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Female Healthcare Experts</Text>
            <Text style={styles.sectionSubtitle}>Specialized in women's health and menstrual care</Text>
            
            {femaleDoctors.map((doctor) => (
              <TouchableOpacity 
                key={doctor.id} 
                style={styles.consultationItem}
                onPress={() => console.log('Doctor pressed:', doctor)}
              >
                <View style={styles.consultationInfo}>
                  <View style={styles.dateStatusRow}>
                    <Text style={styles.consultationDate}>{doctor.date}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: doctor.statusColor }]}>
                      <Text style={styles.statusText}>{doctor.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.doctorName}>{doctor.doctorName}</Text>
                  <Text style={styles.consultationType}>{doctor.type}</Text>
                  <Text style={styles.specializationText}>Specialization: {doctor.specialization}</Text>
                  <Text style={styles.languagesText}>Languages: {doctor.languages.join(', ')}</Text>
                </View>
                <View style={styles.consultationRight}>
                  <TouchableOpacity 
                    style={styles.prescriptionButton}
                    onPress={() => console.log('Contact doctor:', doctor.doctorName)}
                  >
                    <Text style={styles.prescriptionButtonText}>Contact</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Schedule Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Schedule Your Consultation</Text>
          
          <View style={styles.consultationCard}>
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>📹</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Online Consultation</Text>
              <Text style={styles.cardDescription}>Connect with doctors remotely via video call.</Text>
              <TouchableOpacity style={styles.scheduleButton} onPress={handleScheduleOnline}>
                <Text style={styles.scheduleButtonText}>Schedule Now</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.consultationCard}>
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>📞</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Offline Consultation</Text>
              <Text style={styles.cardDescription}>Book an in-person visit to a local clinic.</Text>
              <TouchableOpacity style={styles.scheduleButton} onPress={handleScheduleOffline}>
                <Text style={styles.scheduleButtonText}>Schedule Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Consultations Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Consultations</Text>
            <TouchableOpacity onPress={handleViewAll}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {sortedConsultations.map((consultation) => (
            <TouchableOpacity 
              key={consultation.id} 
              style={styles.consultationItem}
              onPress={() => handleConsultationPress(consultation)}
            >
              <View style={styles.consultationInfo}>
                <View style={styles.dateStatusRow}>
                  <Text style={styles.consultationDate}>{consultation.date}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: consultation.statusColor }]}>
                    <Text style={styles.statusText}>{consultation.status}</Text>
                  </View>
                </View>
                <Text style={styles.doctorName}>{consultation.doctorName}</Text>
                <Text style={styles.consultationType}>{consultation.type}</Text>
              </View>
              <View style={styles.consultationRight}>
                {consultation.prescription && (
                  <TouchableOpacity 
                    style={styles.prescriptionButton}
                    onPress={() => handlePrescriptionPress(consultation)}
                  >
                    <Text style={styles.prescriptionButtonText}>See Prescription</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>🏠</Text>
            <Text style={styles.footerText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>❓</Text>
            <Text style={styles.footerText}>Help</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>👤</Text>
            <Text style={styles.footerText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem}>
            <Text style={styles.footerIcon}>⚙️</Text>
            <Text style={styles.footerText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Prescription Modal */}
      <Modal visible={prescriptionModal} animationType="slide" transparent={true} onRequestClose={closePrescriptionModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Prescription</Text>
              <TouchableOpacity onPress={closePrescriptionModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            {selectedPrescription && (
              <ScrollView style={styles.prescriptionContent}>
                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorNameModal}>{selectedPrescription.doctorName}</Text>
                  <Text style={styles.consultationDateModal}>{selectedPrescription.date}</Text>
                  <Text style={styles.consultationTypeModal}>{selectedPrescription.type}</Text>
                </View>

                <View style={styles.medicinesSection}>
                  <Text style={styles.sectionTitleModal}>Medicines</Text>
                  {selectedPrescription.prescription.medicines.map((medicine, index) => (
                    <View key={index} style={styles.medicineItem}>
                      <Text style={styles.medicineName}>{medicine.name}</Text>
                      <View style={styles.medicineDetails}>
                        <Text style={styles.medicineDetail}>Dosage: {medicine.dosage}</Text>
                        <Text style={styles.medicineDetail}>Frequency: {medicine.frequency}</Text>
                        <Text style={styles.medicineDetail}>Duration: {medicine.duration}</Text>
                      </View>
                    </View>
                  ))}
                </View>

                <View style={styles.instructionsSection}>
                  <Text style={styles.sectionTitleModal}>Instructions</Text>
                  <Text style={styles.instructionsText}>{selectedPrescription.prescription.instructions}</Text>
                </View>

                <View style={styles.followUpSection}>
                  <Text style={styles.sectionTitleModal}>Follow-up</Text>
                  <Text style={styles.followUpText}>{selectedPrescription.prescription.followUp}</Text>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    backgroundColor: '#2f6f96',
    paddingHorizontal: 20, 
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
   headerTitle: { fontSize: 20, fontWeight: 'bold', color: 'white', flex: 1, textAlign: 'center' },
   backButton: {
     paddingVertical: 8,
     paddingHorizontal: 12,
     backgroundColor: 'rgba(255, 255, 255, 0.2)',
     borderRadius: 8,
   },
   backButtonText: { fontSize: 16, color: 'white', fontWeight: '600' },
   emergencyButton: {
     backgroundColor: '#ef4444',
     paddingHorizontal: 14,
     paddingVertical: 8,
     borderRadius: 8,
   },
   emergencyButtonText: { color: 'white', fontWeight: 'bold' },
  scrollView: { flex: 1 },
  section: { backgroundColor: 'white', marginTop: 8, paddingHorizontal: 20, paddingVertical: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginBottom: 16 },
  viewAllText: { fontSize: 14, color: '#6b7280' },
  consultationCard: {
    flexDirection: 'row',
    borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 12, padding: 16, marginBottom: 12, alignItems: 'center',
  },
  cardIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  iconText: { fontSize: 24 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 4 },
  cardDescription: { fontSize: 14, color: '#6b7280', marginBottom: 12 },
  scheduleButton: { backgroundColor: '#2f6f96', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start' },
  scheduleButtonText: { color: 'white', fontSize: 14, fontWeight: '600' },
  consultationItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
   consultationInfo: { flex: 1 },
   dateStatusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
   consultationDate: { fontSize: 12, color: '#6b7280' },
   doctorName: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 2 },
   consultationType: { fontSize: 14, color: '#6b7280' },
   consultationRight: { flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' },
   statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginLeft: 8 },
   statusText: { color: 'white', fontSize: 10, fontWeight: '600' },
   prescriptionButton: { backgroundColor: '#2f6f96', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, minWidth: 120 },
   prescriptionButtonText: { color: 'white', fontSize: 14, fontWeight: '600', textAlign: 'center' },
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
  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: 'white', borderRadius: 16, width: '100%', maxHeight: '80%', elevation: 5 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#374151' },
  closeButton: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center' },
  closeButtonText: { fontSize: 18, color: '#6b7280', fontWeight: 'bold' },
  prescriptionContent: { padding: 20 },
  doctorInfo: { marginBottom: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  doctorNameModal: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginBottom: 4 },
  consultationDateModal: { fontSize: 14, color: '#6b7280', marginBottom: 2 },
  consultationTypeModal: { fontSize: 14, color: '#6b7280' },
  medicinesSection: { marginBottom: 20 },
  sectionTitleModal: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 12 },
  medicineItem: { backgroundColor: '#f9fafb', padding: 12, borderRadius: 8, marginBottom: 8 },
  medicineName: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 },
  medicineDetails: { gap: 4 },
  medicineDetail: { fontSize: 14, color: '#6b7280' },
  instructionsSection: { marginBottom: 20 },
  instructionsText: { fontSize: 14, color: '#374151', lineHeight: 20 },
  followUpSection: { marginBottom: 20 },
  followUpText: { fontSize: 14, color: '#374151', lineHeight: 20 },
  
  // Female Doctors Section Styles
  sectionSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 16 },
  specializationText: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  languagesText: { fontSize: 11, color: '#9ca3af', marginTop: 2 },
});
