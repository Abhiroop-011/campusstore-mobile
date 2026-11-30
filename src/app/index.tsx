import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import { categories, type Category } from "@/data/categories";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleCategoryPress = (category: Category) => {
  Alert.alert(
      category.name,
      `${category.name} products coming soon!`
    );
  };
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.appName}>CampusStore</Text>

        <Text style={styles.tagline}>Everyday essentials for campus life</Text>

        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Campus:</Text>
          <Text style={styles.locationName}>Main Campus</Text>
        </View>
      </View>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search stationery, snacks, and more..."
            placeholderTextColor="#64748B"
            accessibilityLabel="Search campus essentials"
            autoCapitalize="none"
            autoCorrect={false}
          />

          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery}</Text>
        )}

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>

          <Text style={styles.sectionDescription}>
            From lecture supplies to study-break snacks, discover everyday
            essentials for your campus life.
          </Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    padding: 20,
    backgroundColor: "#DBEAFE",
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1E3A8A",
  },
  tagline: {
    marginTop: 6,
    fontSize: 16,
    color: "#334155",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E3A8A",
    marginRight: 8,
  },
  locationName: {
    flex: 1,
    fontSize: 14,
    color: "#334155",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  searchInput: {
    flex:1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: "#0F172A",
  },
  categorySection: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: "#475569",
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clearButton: {
    marginLeft: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#DBEAFE',
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E3A8A',
  },
  searchPreview: {
    marginTop: 12,
    fontSize: 14,
    color: '#475569',
  },

  categoryGrid: {
    marginTop: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
});
