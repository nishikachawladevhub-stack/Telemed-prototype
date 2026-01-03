import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Modal, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function HomePage({ onGetStarted, onEmergencyPress }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setShowLanguageModal(false);
    
    if (language === 'hi' || language === 'pa') {
      Alert.alert(
        'Feature Coming Soon',
        'This feature is currently under development and will be available soon.',
        [{ text: 'OK' }]
      );
    }
  };

  const getLanguageLabel = () => {
    switch (selectedLanguage) {
      case 'hi':
        return 'हिन्दी';
      case 'pa':
        return 'ਪੰਜਾਬੀ';
      default:
        return 'English';
    }
  };

  const handleLoginPress = () => {
    Alert.alert(
      'Feature Coming Soon',
      'Login functionality is currently under development and will be available soon.',
      [{ text: 'OK' }]
    );
  };

  const handleSignUpPress = () => {
    Alert.alert(
      'Feature Coming Soon',
      'Sign up functionality is currently under development and will be available soon.',
      [{ text: 'OK' }]
    );
  };

  const handleGuestPress = () => {
    Alert.alert(
      'Feature Coming Soon',
      'Guest access functionality is currently under development and will be available soon.',
      [{ text: 'OK' }]
    );
  };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.languageButton} 
          onPress={() => setShowLanguageModal(true)}
        >
          <Text style={styles.languageButtonText}>{getLanguageLabel()}</Text>
          <Text style={styles.dropdownArrow}>{icons.arrowDown}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>स्वास्थSetu</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.centerContent}>
        {/* Logo */}
        <View style={styles.logoWrapper}>
          <Image
            style={styles.logo}
            source={require('../assets/logo.png')}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>स्वास्थSetu</Text>
        <Text style={styles.tagline}>Connecting You to Better Health</Text>
        <TouchableOpacity style={styles.getStartedBtn} onPress={onGetStarted} activeOpacity={0.9}>
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>
        
        {/* Login/Signup/Guest Buttons */}
        <View style={styles.authButtonsContainer}>
          <TouchableOpacity style={styles.authButton} onPress={handleLoginPress}>
            <Text style={styles.authButtonIcon}>{icons.login}</Text>
            <Text style={styles.authButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.authButton} onPress={handleSignUpPress}>
            <Text style={styles.authButtonIcon}>{icons.signup}</Text>
            <Text style={styles.authButtonText}>Sign Up</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.authButton} onPress={handleGuestPress}>
            <Text style={styles.authButtonIcon}>{icons.guest}</Text>
            <Text style={styles.authButtonText}>Guest</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowLanguageModal(false)}
        >
          <View style={styles.languageModal}>
            <Text style={styles.modalTitle}>Select Language</Text>
            <TouchableOpacity 
              style={[styles.languageOption, selectedLanguage === 'en' && styles.selectedLanguageOption]}
              onPress={() => handleLanguageSelect('en')}
            >
              <Text style={[styles.languageOptionText, selectedLanguage === 'en' && styles.selectedLanguageText]}>
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.languageOption, selectedLanguage === 'hi' && styles.selectedLanguageOption]}
              onPress={() => handleLanguageSelect('hi')}
            >
              <Text style={[styles.languageOptionText, selectedLanguage === 'hi' && styles.selectedLanguageText]}>
                हिन्दी
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.languageOption, selectedLanguage === 'pa' && styles.selectedLanguageOption]}
              onPress={() => handleLanguageSelect('pa')}
            >
              <Text style={[styles.languageOptionText, selectedLanguage === 'pa' && styles.selectedLanguageText]}>
                ਪੰਜਾਬੀ
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Bottom Navigation */}
      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <TouchableOpacity style={[styles.footerItem, styles.footerItemActive]}>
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
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.lg,
    minWidth: 80,
  },
  languageButtonText: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.semibold,
    marginRight: spacing.xs,
  },
  dropdownArrow: {
    fontSize: typography.sizes.xs,
    color: colors.neutral[50],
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
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['2xl'],
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    width: 200,
    height: 200,
    borderRadius: borderRadius.full,
    backgroundColor: colors.neutral[50],
    ...shadows.lg,
  },
  logo: { 
    width: 180, 
    height: 180, 
    borderRadius: borderRadius.full 
  },
  title: { 
    fontSize: typography.sizes['4xl'], 
    fontWeight: typography.weights.extrabold, 
    color: colors.neutral[800], 
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  tagline: {
    fontSize: typography.sizes.lg,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing['3xl'],
    fontStyle: 'italic',
  },
  getStartedBtn: {
    backgroundColor: colors.primary[600],
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing['2xl'],
    borderRadius: borderRadius.xl,
    ...shadows.md,
  },
  getStartedText: { 
    color: colors.neutral[50], 
    fontWeight: typography.weights.bold, 
    fontSize: typography.sizes.lg 
  },
  
  // Auth Buttons
  authButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing['2xl'],
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  authButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutral[50],
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius['2xl'],
    borderWidth: 1,
    borderColor: colors.primary[200],
    ...shadows.sm,
  },
  authButtonIcon: {
    fontSize: typography.sizes.base,
    marginRight: spacing.sm,
    color: colors.primary[600],
  },
  authButtonText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.neutral[700],
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageModal: {
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '80%',
    maxWidth: 300,
    ...shadows.lg,
  },
  modalTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.neutral[800],
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  languageOption: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    backgroundColor: colors.primary[50],
  },
  selectedLanguageOption: {
    backgroundColor: colors.primary[600],
  },
  languageOptionText: {
    fontSize: typography.sizes.base,
    color: colors.neutral[700],
    textAlign: 'center',
  },
  selectedLanguageText: {
    color: colors.neutral[50],
    fontWeight: typography.weights.semibold,
  },
  
  // Footer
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


