import {StyleSheet, Text, TextInput, View, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.appName}>CampusStore</Text>

        <Text style={styles.tagline}>
          Everyday essentials for campus life
        </Text>

        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Campus:</Text>
          <Text style={styles.locationName}>Main Campus</Text>
        </View>
      </View>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
      >
        <TextInput
          style={styles.searchInput}
          placeholder="Search stationery, snacks, and more..."
          placeholderTextColor="#64748B"
          accessibilityLabel="Search campus essentials"
        />

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>

          <Text style={styles.sectionDescription}>
            From lecture supplies to study-break snacks, discover
            everyday essentials for your campus life.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 20,
    backgroundColor: '#DBEAFE',
  },
  appName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  tagline: {
    marginTop: 6,
    fontSize: 16,
    color: '#334155',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E3A8A',
    marginRight: 8,
  },
  locationName: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0F172A',
  },
  categorySection: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
  },
});