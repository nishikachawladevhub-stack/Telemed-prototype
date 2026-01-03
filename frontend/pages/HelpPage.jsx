import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function HelpPage({ onBack, onEmergencyPress, onFooterNavigation }) {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleContactSupport = () => {
    Alert.alert(
      'Contact Support',
      'Choose how you would like to contact our support team:',
      [
        { text: 'Email Support', onPress: () => Alert.alert('Email', 'support@swasthsetu.com') },
        { text: 'Phone Support', onPress: () => Alert.alert('Phone', '+91-XXX-XXX-XXXX') },
        { text: 'Live Chat', onPress: () => Alert.alert('Live Chat', 'Live chat feature coming soon!') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleReportBug = () => {
    Alert.alert(
      'Report a Bug',
      'Help us improve स्वास्थSetu by reporting any issues you encounter.',
      [
        { text: 'Report Bug', onPress: () => Alert.alert('Thank you!', 'Your feedback has been submitted.') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const FAQData = [
    {
      id: 'getting-started',
      question: 'How do I get started with स्वास्थSetu?',
      answer: 'Welcome to स्वास्थSetu! To get started, simply tap "Get Started" on the home screen. You can then explore our features like symptom checking, finding pharmacies, and booking consultations.'
    },
    {
      id: 'symptom-checker',
      question: 'How does the AI Symptom Checker work?',
      answer: 'Our AI Symptom Checker analyzes your symptoms and provides preliminary health insights. Enter your symptoms in the text field, and our AI will suggest possible conditions and recommend next steps.'
    },
    {
      id: 'pharmacy-finder',
      question: 'How do I find nearby pharmacies?',
      answer: 'Use the "Nearest Pharmacy" feature to locate pharmacies in your area. The app will show you the closest pharmacies with their contact information and available medicines.'
    },
    {
      id: 'consultations',
      question: 'How do I book a doctor consultation?',
      answer: 'Navigate to "Doctor Consultations" from the main menu. You can browse available doctors, check their specialties, and book appointments based on your needs.'
    },
    {
      id: 'emergency',
      question: 'What should I do in case of an emergency?',
      answer: 'For medical emergencies, tap the red "Emergency" button available on every screen. This will provide you with emergency contacts, first aid guides, and quick access to emergency services.'
    },
    {
      id: 'privacy',
      question: 'Is my health data secure?',
      answer: 'Yes, we take your privacy seriously. All your health data is encrypted and stored securely. We comply with healthcare data protection standards and never share your information without consent.'
    }
  ];


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Help */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Help</Text>
          <View style={styles.quickHelpGrid}>
            <TouchableOpacity style={styles.quickHelpCard} onPress={handleContactSupport}>
              <Text style={styles.quickHelpIcon}>{icons.phone}</Text>
              <Text style={styles.quickHelpText}>Contact Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickHelpCard} onPress={handleReportBug}>
              <Text style={styles.quickHelpIcon}>{icons.error}</Text>
              <Text style={styles.quickHelpText}>Report Bug</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickHelpCard} onPress={() => Alert.alert('Feedback', 'Thank you for your feedback!')}>
              <Text style={styles.quickHelpIcon}>{icons.add}</Text>
              <Text style={styles.quickHelpText}>Give Feedback</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickHelpCard} onPress={() => Alert.alert('Rate App', 'Rate us on the app store!')}>
              <Text style={styles.quickHelpIcon}>{icons.check}</Text>
              <Text style={styles.quickHelpText}>Rate App</Text>
            </TouchableOpacity>
          </View>
        </View>


        {/* FAQ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqList}>
            {FAQData.map((faq) => (
              <View key={faq.id} style={styles.faqItem}>
                <TouchableOpacity 
                  style={styles.faqQuestion} 
                  onPress={() => toggleSection(faq.id)}
                >
                  <Text style={styles.faqQuestionText}>{faq.question}</Text>
                  <Text style={styles.faqArrow}>
                    {expandedSection === faq.id ? icons.arrowUp : icons.arrowDown}
                  </Text>
                </TouchableOpacity>
                {expandedSection === faq.id && (
                  <View style={styles.faqAnswer}>
                    <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>App Version:</Text>
              <Text style={styles.infoValue}>स्वास्थSetu v1.0.0</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Last Updated:</Text>
              <Text style={styles.infoValue}>December 2024</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Platform:</Text>
              <Text style={styles.infoValue}>React Native</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Support:</Text>
              <Text style={styles.infoValue}>24/7 Available</Text>
            </View>
          </View>
        </View>

        {/* Emergency Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Information</Text>
          <View style={styles.emergencyCard}>
            <Text style={styles.emergencyTitle}>🚨 In Case of Emergency</Text>
            <Text style={styles.emergencyText}>
              • Call 108 for ambulance services{'\n'}
              • Call 102 for police{'\n'}
              • Use the Emergency button in the app{'\n'}
              • Contact your nearest hospital{'\n'}
              • Keep emergency contacts updated in your profile
            </Text>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactCard}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>{icons.email}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>support@swasthsetu.com</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>{icons.phone}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Phone</Text>
                <Text style={styles.contactValue}>+91-XXX-XXX-XXXX</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>{icons.website}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Website</Text>
                <Text style={styles.contactValue}>www.swasthsetu.com</Text>
              </View>
            </View>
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
          <TouchableOpacity style={[styles.footerItem, styles.footerItemActive]}>
            <Text style={styles.footerIcon}>{icons.help}</Text>
            <Text style={styles.footerText}>Help</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => onFooterNavigation('profile')}>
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
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  backButtonText: { fontSize: 16, color: 'white', fontWeight: '600' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: 'white', flex: 1, textAlign: 'center' },
  emergencyButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ef4444',
    borderRadius: 8,
  },
  emergencyText: { fontSize: 14, color: 'white', fontWeight: '700' },
  content: { flex: 1, padding: 20 },
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 16 },
  
  // Quick Help
  quickHelpGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickHelpCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: '48%',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickHelpIcon: { fontSize: 28, marginBottom: 8 },
  quickHelpText: { fontSize: 14, fontWeight: '600', color: '#374151', textAlign: 'center' },
  
  
  // FAQ
  faqList: { backgroundColor: 'white', borderRadius: 16, overflow: 'hidden' },
  faqItem: { borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'space-between',
  },
  faqQuestionText: { fontSize: 16, fontWeight: '600', color: '#111827', flex: 1, marginRight: 10 },
  faqArrow: { fontSize: 16, color: '#6b7280' },
  faqAnswer: { padding: 20, paddingTop: 0, backgroundColor: '#f9fafb' },
  faqAnswerText: { fontSize: 14, color: '#374151', lineHeight: 20 },
  
  // Info Card
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  infoLabel: { fontSize: 16, color: '#6b7280' },
  infoValue: { fontSize: 16, fontWeight: '600', color: '#111827' },
  
  // Emergency Card
  emergencyCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  emergencyTitle: { fontSize: 18, fontWeight: 'bold', color: '#dc2626', marginBottom: 12 },
  emergencyText: { fontSize: 14, color: '#7f1d1d', lineHeight: 20 },
  
  // Contact Card
  contactCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  contactIcon: { fontSize: 20, marginRight: 16, width: 30 },
  contactInfo: { flex: 1 },
  contactLabel: { fontSize: 14, color: '#6b7280', marginBottom: 2 },
  contactValue: { fontSize: 16, fontWeight: '600', color: '#111827' },
  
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