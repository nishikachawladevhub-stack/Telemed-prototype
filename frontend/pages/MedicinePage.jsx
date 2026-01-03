import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';

export default function MedicinePage({ onBack, onEmergencyPress }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Pharmacy data with addresses
  const pharmacies = [
    {
      id: 1,
      name: 'Raja Medical Hall',
      hours: 'Mon-Sat: 9 AM - 8 PM',
      phone: '+91-98145-57444',
      address: 'Inside Alohran Gate, Ghas Mandi Road, Nabha – 147201',
      status: 'Available',
      statusColor: '#3b82f6',
      medicines: ['Paracetamol', 'Cough Syrup', 'Amoxicillin', 'Vitamin D', 'Ibuprofen', 'Aspirin', 'Antibiotics', 'Pain Relief', 'Fever Medicine', 'Cold Medicine']
    },
    {
      id: 2,
      name: 'Chopra Medical Agencies',
      hours: 'Mon-Sat: 9 AM - 8 PM',
      phone: '+91-98765-43210',
      address: 'Near Patiala Central Co-op. Bank, Sadar Bazar, Nabha – 147201',
      status: 'Available',
      statusColor: '#3b82f6',
      medicines: ['Cough Syrup', 'Paracetamol', 'Ibuprofen', 'Antibiotics', 'Vitamin C', 'Calcium', 'Iron Supplements', 'Digestive Medicine', 'Skin Cream', 'Eye Drops'],
      isDelivery: true
    },
    {
      id: 3,
      name: 'Prem Medical Store',
      hours: '24/7 Full Time',
      phone: '070090 11125',
      address: 'Bhawra Bazar, Nabha, Punjab 147201 — Near Aggarwal Dharamshala',
      status: 'Available',
      statusColor: '#3b82f6',
      medicines: ['Cough Syrup', 'Paracetamol', 'Metformin', 'Lisinopril', 'Blood Pressure Medicine', 'Diabetes Medicine', 'Heart Medicine', 'Cholesterol Medicine', 'Thyroid Medicine', 'Emergency Medicine'],
      isDelivery: true,
      is24Hours: true
    },
    {
      id: 4,
      name: 'Satkartar Medical Hall',
      hours: 'Mon-Sun: 7 AM - 10 PM',
      phone: '+91-94638-68768',
      address: 'Near Telephone Exchange, Exchange Road, Mehs Gate, Near Preet Vihar, Nabha – 147201',
      status: 'Available',
      statusColor: '#3b82f6',
      medicines: ['Cough Syrup', 'Paracetamol', 'Amoxicillin', 'Vitamin C', 'Multivitamins', 'Protein Powder', 'Health Supplements', 'Baby Medicine', 'Women Health', 'Men Health']
    },
    {
      id: 5,
      name: 'Zeelab Pharmacy',
      hours: 'Everyday: 8 AM - 10 PM',
      phone: '+91-98765-43211',
      address: 'Main Market, Nabha – 147201',
      status: 'Limited Stock',
      statusColor: '#6b7280',
      medicines: ['Paracetamol', 'Ibuprofen', 'Basic Medicine', 'First Aid', 'Bandages', 'Antiseptic', 'Thermometer', 'Blood Pressure Monitor', 'Glucose Meter', 'Oxygen Concentrator']
    },
    {
      id: 6,
      name: 'Nabha Medical Store',
      hours: 'Mon-Sun: 7 AM - 9 PM',
      phone: '+91-98765-43212',
      address: 'City Center, Nabha – 147201',
      status: 'Available',
      statusColor: '#3b82f6',
      medicines: ['Cough Syrup', 'Paracetamol', 'Amoxicillin', 'Vitamin D', 'Antibiotics', 'Prescription Medicine', 'Specialty Medicine', 'Rare Medicine', 'Imported Medicine', 'Generic Medicine'],
      isDelivery: true
    },
    {
      id: 7,
      name: 'Vinod Medical Hall',
      hours: 'Mon-Fri: 9 AM - 7 PM',
      phone: '+91-98765-43213',
      address: 'Industrial Area, Nabha – 147201',
      status: 'Unavailable',
      statusColor: '#ef4444',
      medicines: []
    }
  ];

  const filters = ['All', 'Delivery', '24/7'];

  // Filter and search logic
  const getFilteredPharmacies = () => {
    let filtered = pharmacies;

    // Only apply search filter if search has been performed
    if (searchPerformed && searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(pharmacy => 
        pharmacy.name.toLowerCase().includes(query) ||
        pharmacy.medicines.some(medicine => 
          medicine.toLowerCase().includes(query)
        )
      );
    }

    // Apply status filter
    if (selectedFilter === 'Delivery') {
      filtered = filtered.filter(pharmacy => pharmacy.isDelivery);
    } else if (selectedFilter === '24/7') {
      filtered = filtered.filter(pharmacy => pharmacy.is24Hours);
    }

    return filtered;
  };

  const handlePharmacyPress = (pharmacy) => {
    Alert.alert(
      pharmacy.name,
      `Hours: ${pharmacy.hours}\nPhone: ${pharmacy.phone}\nStatus: ${pharmacy.status}`,
      [
        { text: 'Call', onPress: () => console.log('Calling pharmacy') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleAddressPress = (pharmacy) => {
    Alert.alert(
      `${pharmacy.name} - Address`,
      pharmacy.address,
      [
        { text: 'Copy Address', onPress: () => console.log('Address copied') },
        { text: 'Close', style: 'cancel' }
      ]
    );
  };

  const handleFilterPress = (filter) => {
    setSelectedFilter(filter);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleSearchSubmit = () => {
    setSearchPerformed(true);
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setSearchPerformed(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nearest Store</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={onEmergencyPress}>
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search pharmacies or medicines..."
              value={searchQuery}
              onChangeText={handleSearch}
              onSubmitEditing={handleSearchSubmit}
              returnKeyType="done"
              placeholderTextColor="#9ca3af"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={handleSearchClear} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.filterButtonActive
              ]}
              onPress={() => handleFilterPress(filter)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedFilter === filter && styles.filterButtonTextActive
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Pharmacies Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby Pharmacies</Text>
          
          {getFilteredPharmacies().map((pharmacy) => (
            <TouchableOpacity 
              key={pharmacy.id} 
              style={styles.pharmacyItem}
              onPress={() => handlePharmacyPress(pharmacy)}
            >
              <View style={styles.pharmacyInfo}>
                <Text style={styles.pharmacyName}>{pharmacy.name}</Text>
                {searchPerformed && searchQuery.trim() && (
                  <Text style={styles.medicineMatch}>
                    Available: {pharmacy.medicines.filter(med => 
                      med.toLowerCase().includes(searchQuery.trim().toLowerCase())
                    ).join(', ')}
                  </Text>
                )}
                <View style={styles.pharmacyDetails}>
                  <Text style={styles.pharmacyDetail}>🕒 {pharmacy.hours}</Text>
                  <Text style={styles.pharmacyDetail}>📞 {pharmacy.phone}</Text>
                </View>
              </View>
              <View style={styles.pharmacyRight}>
                <TouchableOpacity 
                  style={styles.addressButton}
                  onPress={() => handleAddressPress(pharmacy)}
                >
                  <Text style={styles.addressButtonText}>Address</Text>
                </TouchableOpacity>
                <Text style={styles.arrowIcon}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
          
          {getFilteredPharmacies().length === 0 && searchPerformed && (
            <Text style={styles.noResultsText}>
              No pharmacies found for your search.
            </Text>
          )}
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
  scrollView: { flex: 1 },
  searchContainer: { padding: 20, paddingBottom: 10 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchIcon: { fontSize: 18, marginRight: 12, color: '#6b7280' },
  searchInput: { flex: 1, fontSize: 16, color: '#374151' },
  clearButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    marginLeft: 8,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  section: { backgroundColor: 'white', marginTop: 8, paddingHorizontal: 20, paddingVertical: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginBottom: 16 },
  pharmacyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  pharmacyInfo: { flex: 1 },
  pharmacyName: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 4 },
  medicineMatch: { fontSize: 12, color: '#10b981', marginBottom: 4, fontStyle: 'italic' },
  pharmacyDetails: { gap: 4 },
  pharmacyDetail: { fontSize: 12, color: '#9ca3af' },
  noResultsText: { 
    textAlign: 'center', 
    fontSize: 16, 
    color: '#9ca3af', 
    marginTop: 20,
    fontStyle: 'italic'
  },
  pharmacyRight: { flexDirection: 'row', alignItems: 'center' },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  statusText: { color: 'white', fontSize: 12, fontWeight: '600' },
  addressButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    marginRight: 8,
  },
  addressButtonText: { fontSize: 12, fontWeight: '600', color: '#6b7280' },
  arrowIcon: { fontSize: 18, color: '#6b7280' },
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



