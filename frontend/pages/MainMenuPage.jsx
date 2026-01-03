import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../utils/designSystem';

export default function MainMenuPage({ onSelect, onEmergencyPress }) {
  const MenuCard = ({ title, renderIcon, onPress }) => {
    const scale = React.useRef(new Animated.Value(1)).current;

    const handleIn = () => {
      Animated.spring(scale, {
        toValue: 0.95,
        useNativeDriver: true,
        speed: 20,
        bounciness: 6,
      }).start();
    };

    const handleOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 6,
      }).start();
    };

    return (
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Pressable
          style={({ pressed }) => [styles.cardInner, pressed && styles.cardPressed]}
          onPress={onPress}
          onPressIn={handleIn}
          onPressOut={handleOut}
        >
          <View style={styles.cardIconWrapper}>{renderIcon?.()}</View>
          <Text style={styles.cardTitle}>{title}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => onSelect && onSelect('home')}>
          <Text style={styles.backButtonText}>Home</Text>
        </Pressable>
        <Text style={styles.headerTitle}>स्वास्थSetu</Text>
        <Pressable style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyText}>Emergency</Text>
        </Pressable>
      </View>

      {/* BODY */}
      <View style={styles.body}>
        <View style={styles.grid}>
          <MenuCard title="Doctor Consultations" onPress={() => onSelect('consultations')} renderIcon={() => (
            <MaterialIcons name="medical-services" size={38} color="#1e3a8a" />
          )} />
          <MenuCard title="Records" onPress={() => onSelect('records')} renderIcon={() => (
            <MaterialIcons name="insert-drive-file" size={38} color="#1e3a8a" />
          )} />
          <MenuCard title="Nearest Pharmacy" onPress={() => onSelect('pharmacy')} renderIcon={() => (
            <MaterialIcons name="local-pharmacy" size={38} color="#1e3a8a" />
          )} />
          <MenuCard title="AI Symptom Checker" onPress={() => onSelect('symptoms')} renderIcon={() => (
            <FontAwesome5 name="brain" size={38} color="#1e3a8a" />
          )} />
          <MenuCard title="Maternal & Child Care" onPress={() => onSelect('maternal')} renderIcon={() => (
            <FontAwesome5 name="baby" size={38} color="#1e3a8a" />
          )} />
          <MenuCard title="Menstrual Hygiene" onPress={() => onSelect('menstrual')} renderIcon={() => (
            <FontAwesome5 name="tint" size={38} color="#1e3a8a" />
          )} />
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <Pressable style={[styles.footerItem, styles.footerItemActive]} onPress={() => onSelect('home')}>
            <MaterialIcons name="home" size={18} color="#ffffff" />
            <Text style={styles.footerText}>Home</Text>
          </Pressable>
          <Pressable style={styles.footerItem} onPress={() => onSelect('help')}>
            <MaterialIcons name="help" size={18} color="#ffffff" />
            <Text style={styles.footerText}>Help</Text>
          </Pressable>
          <Pressable style={styles.footerItem} onPress={() => onSelect('profile')}>
            <MaterialIcons name="person" size={18} color="#ffffff" />
            <Text style={styles.footerText}>Profile</Text>
          </Pressable>
          <Pressable style={styles.footerItem} onPress={() => onSelect('settings')}>
            <MaterialIcons name="settings" size={18} color="#ffffff" />
            <Text style={styles.footerText}>Settings</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.primary[50] 
  },

  // HEADER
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
  emergencyText: { 
    fontSize: typography.sizes.sm, 
    color: colors.neutral[50], 
    fontWeight: typography.weights.bold 
  },

  // BODY
  body: {
    flex: 1,
    justifyContent: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.lg,
    columnGap: spacing.md,
    paddingHorizontal: spacing.lg,
  },

  // CARD
  card: {
    flexBasis: '48%',
    aspectRatio: 1,
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
    borderWidth: 1,
    borderColor: colors.primary[200],
    overflow: 'hidden',
  },
  cardInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.xl,
  },
  cardPressed: {
    backgroundColor: colors.primary[50],
  },
  cardIcon: { 
    fontSize: typography.sizes['4xl'], 
    marginBottom: spacing.sm,
    color: colors.primary[600],
  },
  cardTitle: { 
    fontWeight: typography.weights.bold, 
    color: colors.neutral[800], 
    textAlign: 'center', 
    fontSize: typography.sizes.base 
  },
  cardIconWrapper: { 
    marginBottom: spacing.sm, 
    width: 42, 
    height: 42, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },

  // FOOTER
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
