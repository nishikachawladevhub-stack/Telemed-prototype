/**
 * @fileoverview A reusable component for the top navigation bar of the app.
 * It displays the app's title and provides a language selector.
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { translations } from '../utils/translations';

// A simple language context for demonstration. In a full app, this would be a real context.
// For now, we'll manage language state directly in this component.

const Header = () => {
  const [language, setLanguage] = useState('en');

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    // You would typically save this language preference to device storage here
    // and update a global state or context for other components to use.
  };

  const getTranslation = (key) => {
    return translations[language][key] || translations['en'][key];
  };

  return (
    <View style={styles.header}>
      <Text style={styles.title}>{getTranslation('app.name')}</Text>
      <View style={styles.languageSelector}>
        <TouchableOpacity
          style={[styles.languageButton, language === 'en' && styles.activeButton]}
          onPress={() => handleLanguageChange('en')}
        >
          <Text style={styles.buttonText}>EN</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.languageButton, language === 'hi' && styles.activeButton]}
          onPress={() => handleLanguageChange('hi')}
        >
          <Text style={styles.buttonText}>HI</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.languageButton, language === 'pa' && styles.activeButton]}
          onPress={() => handleLanguageChange('pa')}
        >
          <Text style={styles.buttonText}>PA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    width: '100%',
    padding: 16,
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#059669',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  languageSelector: {
    flexDirection: 'row',
  },
  languageButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginLeft: 8,
  },
  activeButton: {
    backgroundColor: '#ffffff',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default Header;
