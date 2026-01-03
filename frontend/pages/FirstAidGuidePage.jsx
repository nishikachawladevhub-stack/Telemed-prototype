import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Linking, Alert } from 'react-native';

export default function FirstAidGuidePage({ onBack, category }) {
  const handleCallAmbulance = async () => {
    try {
      const phoneNumber = 'tel:108';
      const supported = await Linking.canOpenURL(phoneNumber);
      if (supported) {
        await Linking.openURL(phoneNumber);
      } else {
        Alert.alert('Unable to open dialer', 'Please call 108 manually.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not initiate a call.');
    }
  };

  const getGuideData = () => {
    switch (category) {
      case 'chest-pain':
        return {
          title: '❤️ Chest Pain',
          steps: [
            'Have the person sit down and rest',
            'Loosen tight clothing',
            'If they have prescribed medication (like nitroglycerin), help them take it',
            'Call 108 immediately if pain is severe or lasts more than 5 minutes',
            'Stay with the person and monitor their condition',
            'If they become unconscious, start CPR'
          ]
        };
      case 'not-breathing':
        return {
          title: '🫁 Not Breathing - CPR Guide',
          steps: [
            'Check for responsiveness - tap shoulders and shout',
            'Call 108 immediately',
            'Place person on their back on a firm surface',
            'Place heel of one hand on center of chest',
            'Place other hand on top, interlock fingers',
            'Push hard and fast - 2 inches deep, 100-120 compressions per minute',
            'Continue until help arrives or person starts breathing',
            'If trained, give 2 rescue breaths after every 30 compressions'
          ]
        };
      case 'severe-bleeding':
        return {
          title: '🩸 Severe Bleeding Control',
          steps: [
            'Call 108 immediately',
            'Apply direct pressure to the wound with clean cloth or bandage',
            'Elevate the injured area above heart level if possible',
            'Do not remove objects stuck in the wound',
            'If bleeding soaks through, add more cloth on top - do not remove first layer',
            'Apply pressure for at least 10-15 minutes',
            'If bleeding doesn\'t stop, apply pressure to pressure points',
            'Keep the person warm and calm'
          ]
        };
      case 'seizure':
        return {
          title: '⚡ Seizure First Aid',
          steps: [
            'Stay calm and time the seizure',
            'Move dangerous objects away from the person',
            'Do NOT hold the person down or put anything in their mouth',
            'Place something soft under their head',
            'Turn them on their side to help breathing',
            'Call 108 if seizure lasts more than 5 minutes',
            'Stay with them until fully conscious',
            'After seizure, help them to a safe position'
          ]
        };
      case 'burns':
        return {
          title: '🔥 Burn Treatment',
          steps: [
            'Remove person from heat source',
            'Cool the burn with cool running water for 10-15 minutes',
            'Do NOT use ice or very cold water',
            'Remove jewelry or tight clothing before swelling',
            'Cover with clean, dry cloth or bandage',
            'Do NOT break blisters or apply creams',
            'Call 108 for severe burns (large area, deep, or on face/hands)',
            'Keep person warm and comfortable'
          ]
        };
      case 'other':
        return {
          title: '❓ General Emergency Steps',
          steps: [
            'Stay calm and assess the situation',
            'Call 108 immediately for serious injuries',
            'Check if the person is conscious and breathing',
            'Do not move the person unless in immediate danger',
            'Keep the person warm and comfortable',
            'Monitor their condition until help arrives',
            'If unconscious, place in recovery position',
            'Stay with the person and reassure them'
          ]
        };
      default:
        return {
          title: 'Emergency Guide',
          steps: ['Call 108 immediately', 'Stay with the person', 'Follow instructions from emergency services']
        };
    }
  };

  const guideData = getGuideData();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>First Aid Guide</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{guideData.title}</Text>
        
        <View style={styles.stepsContainer}>
          {guideData.steps.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.emergencyCallContainer}>
          <TouchableOpacity style={styles.emergencyCallButton} onPress={handleCallAmbulance}>
            <Text style={styles.emergencyCallIcon}>📞</Text>
            <Text style={styles.emergencyCallText}>Call Ambulance (108)</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.warningNote}>
          <Text style={styles.warningText}>
            ⚠️ This is general guidance only. Always call 108 for medical emergencies and follow instructions from emergency services.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    backgroundColor: '#dc2626',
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
  backButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 80,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 30,
  },
  stepsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    marginTop: 2,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  emergencyCallContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emergencyCallButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  emergencyCallIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  emergencyCallText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  warningNote: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 12,
    padding: 16,
  },
  warningText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 20,
  },
});

