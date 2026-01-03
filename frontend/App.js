import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';

import RecordsPage from './pages/RecordsPage';
import MedicinePage from './pages/MedicinePage';
import SymptomPage from './pages/SymptomPage';
import HomePage from './pages/HomePage';
import MainMenuPage from './pages/MainMenuPage';
import ConsultationsPage from './pages/ConsultationsPage';
import MaternalPage from './pages/MaternalPage';
import MenstrualPage from './pages/MenstrualPage';
import PadInfoPage from './pages/PadInfoPage';
import CupInfoPage from './pages/CupInfoPage';
import UnderwearInfoPage from './pages/UnderwearInfoPage';
import EmergencyModal from './components/EmergencyModal';
import EmergencyCategoriesPage from './pages/EmergencyCategoriesPage';
import FirstAidGuidePage from './pages/FirstAidGuidePage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';

const TabButton = ({ label, active, onPress }) => (
  <TouchableOpacity onPress={onPress} style={[styles.tabBtn, active && styles.tabBtnActive]} activeOpacity={0.8}>
    <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
  </TouchableOpacity>
);

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'menu' | 'app' | custom pages
  const [tab, setTab] = useState('symptoms');
  const [emergencyModalVisible, setEmergencyModalVisible] = useState(false);
  const [selectedEmergencyCategory, setSelectedEmergencyCategory] = useState(null);

  const handleFooterNavigation = (page) => {
    switch (page) {
      case 'home':
        setScreen('home');
        break;
      case 'help':
        setScreen('help');
        break;
      case 'profile':
        setScreen('profile');
        break;
      case 'settings':
        setScreen('settings');
        break;
      default:
        break;
    }
  };

  const handleGetStarted = () => {
    setScreen('menu');
  };


  const handleEmergencyPress = () => {
    setEmergencyModalVisible(true);
  };

  const handleEmergencyModalClose = () => {
    setEmergencyModalVisible(false);
  };

  const handleFirstAidPress = () => {
    setScreen('emergency-categories');
  };

  const handleEmergencyCategorySelect = (category) => {
    setSelectedEmergencyCategory(category);
    setScreen('first-aid-guide');
  };

  const handleBackFromEmergency = () => {
    if (screen === 'first-aid-guide') {
      setScreen('emergency-categories');
    } else if (screen === 'emergency-categories') {
      setScreen('menu');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {screen === 'home' ? (
        <HomePage
          onGetStarted={handleGetStarted}
          onEmergencyPress={handleEmergencyPress}
        />
      ) : screen === 'menu' ? (
        <MainMenuPage
          onSelect={(key) => {
            if (key === 'records') { setScreen('app'); setTab('records'); }
            else if (key === 'symptoms') { setScreen('app'); setTab('symptoms'); }
            else if (key === 'pharmacy') { setScreen('app'); setTab('medicines'); }
            else if (key === 'consultations') { setScreen('consultations'); }
            else if (key === 'maternal') { setScreen('maternal'); }
            else if (key === 'menstrual') { setScreen('menstrual'); }
            else if (key === 'profile') { setScreen('profile'); }
            else if (key === 'settings') { setScreen('settings'); }
            else if (key === 'help') { setScreen('help'); }
            else if (key === 'home') { setScreen('home'); }
          }}
          onEmergencyPress={handleEmergencyPress}
          onSettings={() => {}}
          onAlerts={() => {}}
        />
      ) : screen === 'consultations' ? (
        <ConsultationsPage onBack={() => setScreen('menu')} onEmergencyPress={handleEmergencyPress} />
      ) : screen === 'maternal' ? (
        <MaternalPage onBack={() => setScreen('menu')} onEmergencyPress={handleEmergencyPress} />
      ) : screen === 'menstrual' ? (
        <MenstrualPage
          onBack={() => setScreen('menu')}
          onEmergencyPress={handleEmergencyPress}
          onNavigate={(key) => {
            if (key === 'pads') setScreen('pads');
            if (key === 'cup') setScreen('cup');
            if (key === 'underwear') setScreen('underwear');
            if (key === 'consult') setScreen('consultations');
          }}
        />
      ) : screen === 'pads' ? (
        <PadInfoPage onBack={() => setScreen('menstrual')} />
      ) : screen === 'cup' ? (
        <CupInfoPage onBack={() => setScreen('menstrual')} />
      ) : screen === 'underwear' ? (
        <UnderwearInfoPage onBack={() => setScreen('menstrual')} />
      ) : screen === 'emergency-categories' ? (
        <EmergencyCategoriesPage 
          onBack={handleBackFromEmergency}
          onSelectCategory={handleEmergencyCategorySelect}
        />
      ) : screen === 'first-aid-guide' ? (
        <FirstAidGuidePage 
          onBack={handleBackFromEmergency}
          category={selectedEmergencyCategory}
        />
      ) : screen === 'profile' ? (
        <ProfilePage 
          onBack={() => setScreen('menu')} 
          onEmergencyPress={handleEmergencyPress}
          onFooterNavigation={handleFooterNavigation}
        />
      ) : screen === 'settings' ? (
        <SettingsPage 
          onBack={() => setScreen('menu')} 
          onEmergencyPress={handleEmergencyPress}
          onFooterNavigation={handleFooterNavigation}
        />
      ) : screen === 'help' ? (
        <HelpPage 
          onBack={() => setScreen('menu')} 
          onEmergencyPress={handleEmergencyPress}
          onFooterNavigation={handleFooterNavigation}
        />
      ) : (
        <>
          {tab !== 'symptoms' && tab !== 'records' && tab !== 'medicines' && (
            <View style={styles.floatingBack}>
              <TouchableOpacity onPress={() => setScreen('menu')} style={styles.floatingBackBtn} activeOpacity={0.8}>
                <Text style={styles.floatingBackText}>←</Text>
              </TouchableOpacity>
            </View>
          )}
          {tab !== 'symptoms' && tab !== 'records' && tab !== 'medicines' && (
            <View style={styles.tabBar}>
              <TabButton label="Symptoms"  active={tab === 'symptoms'}  onPress={() => setTab('symptoms')} />
              <TabButton label="Records"   active={tab === 'records'}   onPress={() => setTab('records')} />
              <TabButton label="Medicines" active={tab === 'medicines'} onPress={() => setTab('medicines')} />
            </View>
          )}

          <View style={{ flex: 1 }}>
            {tab === 'symptoms'  && <SymptomPage onBack={() => setScreen('menu')} onEmergencyPress={handleEmergencyPress} />}
            {tab === 'records'   && <RecordsPage onBack={() => setScreen('menu')} onEmergencyPress={handleEmergencyPress} />}
            {tab === 'medicines' && <MedicinePage onBack={() => setScreen('menu')} onEmergencyPress={handleEmergencyPress} />}
          </View>
        </>
      )}

      {/* Emergency Modal */}
      <EmergencyModal
        visible={emergencyModalVisible}
        onClose={handleEmergencyModalClose}
        onFirstAid={handleFirstAidPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  floatingBack: { position: 'absolute', top: 10, left: 10, zIndex: 50 },
  floatingBackBtn: {
    backgroundColor: 'white',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  floatingBackText: { fontSize: 18, color: '#10b981', fontWeight: '800' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#10b981' },
  tabText: { fontWeight: '600', color: '#374151' },
  tabTextActive: { color: 'white' },
});
