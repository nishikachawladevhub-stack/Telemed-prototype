import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function UnderwearInfoPage({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Period Underwear</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.lead}>Absorbent underwear for comfortable protection.</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Guidance</Text>
          <Text style={styles.item}>• Choose correct absorbency and size.</Text>
          <Text style={styles.item}>• Rinse in cold water before washing.</Text>
          <Text style={styles.item}>• Air-dry; avoid fabric softeners to preserve absorbency.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  backBtn: { paddingVertical: 6, paddingHorizontal: 8 },
  backText: { fontSize: 18, color: '#0ea5e9', fontWeight: '800' },
  title: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  body: { padding: 16, gap: 12 },
  lead: { color: '#334155' },
  card: { backgroundColor: '#ffffff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  cardTitle: { fontWeight: '900', color: '#0f172a', marginBottom: 8 },
  item: { color: '#334155', marginTop: 4 },
});


