import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Switch } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function SettingsPage({ onBack, onEmergencyPress, onFooterNavigation }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [dataConsent, setDataConsent] = useState(true);

  const handleLanguageSelection = () => {
    Alert.alert(
      'Language Selection',
      'Choose your preferred language',
      [
        { text: 'English', onPress: () => Alert.alert('Language set to English') },
        { text: 'हिन्दी', onPress: () => Alert.alert('Feature Coming Soon', 'Hindi language support is under development') },
        { text: 'ਪੰਜਾਬੀ', onPress: () => Alert.alert('Feature Coming Soon', 'Punjabi language support is under development') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleNotificationSettings = () => {
    Alert.alert('Notification Settings', 'Detailed notification preferences coming soon!');
  };

  const handlePrivacySettings = () => {
    Alert.alert('Privacy & Security', 'Privacy settings management coming soon!');
  };

  const handleAppInfo = () => {
    Alert.alert(
      'App Information',
      'स्वास्थSetu v1.0.0\n\nConnecting You to Better Health\n\n© 2024 Telemedicine App',
      [{ text: 'OK' }]
    );
  };

  const handleDataConsent = () => {
    Alert.alert(
      'Data Consent',
      'We respect your privacy. Your health data is encrypted and stored securely.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Notification Preferences */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.notification}</Text>
            <Text style={styles.sectionTitle}>Notifications</Text>
          </View>
          
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingSubtitle}>Receive reminders and alerts</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.neutral[300], true: colors.primary[600] }}
                thumbColor={notificationsEnabled ? colors.neutral[50] : colors.neutral[100]}
              />
            </View>

            <TouchableOpacity style={styles.settingItem} onPress={handleNotificationSettings}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Notification Preferences</Text>
                <Text style={styles.settingSubtitle}>Customize alert types and timing</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Language & Theme */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.language}</Text>
            <Text style={styles.sectionTitle}>Language & Theme</Text>
          </View>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleLanguageSelection}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Language Selection</Text>
                <Text style={styles.settingSubtitle}>English, हिन्दी, ਪੰਜਾਬੀ</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Dark Mode</Text>
                <Text style={styles.settingSubtitle}>Switch between light and dark themes</Text>
              </View>
              <Switch
                value={darkModeEnabled}
                onValueChange={setDarkModeEnabled}
                trackColor={{ false: colors.neutral[300], true: colors.primary[600] }}
                thumbColor={darkModeEnabled ? colors.neutral[50] : colors.neutral[100]}
              />
            </View>
          </View>
        </View>

        {/* Privacy & Security */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.settings}</Text>
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
          </View>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handlePrivacySettings}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Privacy Settings</Text>
                <Text style={styles.settingSubtitle}>Manage data sharing and permissions</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={handleDataConsent}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Data Consent</Text>
                <Text style={styles.settingSubtitle}>Review data usage and storage</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Data Sharing Consent</Text>
                <Text style={styles.settingSubtitle}>Allow sharing for better healthcare</Text>
              </View>
              <Switch
                value={dataConsent}
                onValueChange={setDataConsent}
                trackColor={{ false: colors.neutral[300], true: colors.primary[600] }}
                thumbColor={dataConsent ? colors.neutral[50] : colors.neutral[100]}
              />
            </View>
          </View>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.info}</Text>
            <Text style={styles.sectionTitle}>App Information</Text>
          </View>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleAppInfo}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>App Version</Text>
                <Text style={styles.settingSubtitle}>स्वास्थSetu v1.0.0</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Check for Updates</Text>
                <Text style={styles.settingSubtitle}>Latest version available</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Terms of Service</Text>
                <Text style={styles.settingSubtitle}>Read our terms and conditions</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Privacy Policy</Text>
                <Text style={styles.settingSubtitle}>How we protect your data</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icons.help}</Text>
            <Text style={styles.sectionTitle}>Support</Text>
          </View>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Help Center</Text>
                <Text style={styles.settingSubtitle}>Get help and tutorials</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Contact Support</Text>
                <Text style={styles.settingSubtitle}>Chat with our support team</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Report a Bug</Text>
                <Text style={styles.settingSubtitle}>Help us improve the app</Text>
              </View>
              <Text style={styles.arrow}>{icons.arrowRight}</Text>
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
          <TouchableOpacity style={styles.footerItem} onPress={() => onFooterNavigation('profile')}>
            <Text style={styles.footerIcon}>{icons.profile}</Text>
            <Text style={styles.footerText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.footerItem, styles.footerItemActive]}>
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
  settingsCard: {
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  settingInfo: { flex: 1 },
  settingTitle: { 
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.semibold, 
    color: colors.neutral[800], 
    marginBottom: spacing.xs 
  },
  settingSubtitle: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[600] 
  },
  arrow: { 
    fontSize: typography.sizes.xl, 
    color: colors.neutral[400] 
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