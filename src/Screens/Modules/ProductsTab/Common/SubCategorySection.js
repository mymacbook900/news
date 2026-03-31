import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import SectionHeader from "../../../Components/UI/SectionHeader";
import { rw } from "../../../../Helpers/ResponsiveHW";

export default function SubCategorySection({
  category,
  selectedSubcategory,
  onSelectSubcategory,
  onClose
}) {
  if (!category?.subcategories?.length) return null;

  return (
    <View style={styles.container}>
        <SectionHeader title={category.name} seeMore={false}/>

      {/* Subcategory Grid */}
      <View style={styles.grid}>
        {category.subcategories.map((sub) => (
          <TouchableOpacity
            key={sub.id}
            style={[
              styles.card,
              selectedSubcategory === sub.name && styles.activeCard
            ]}
            onPress={() => onSelectSubcategory(sub.name)}
          >
            <View style={styles.iconBox}>
              <Text style={styles.icon}>📦</Text>
            </View>
            <Text style={styles.subName}>{sub.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  close: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    width: rw(100) ,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  activeCard: {
    backgroundColor: "#EEF2FF",
    borderColor: "#8B5CF6",
  },
  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: "#FFF",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: { fontSize: 20 },
  subName: {
    fontSize: rw(10),
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
    color: "#111827",
  },
  count: { fontSize: 11, color: "#6B7280" },
});
