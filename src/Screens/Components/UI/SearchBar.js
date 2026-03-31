import React, { memo, useCallback, useState, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Search } from "lucide-react-native";
import { useTheme } from "react-native-paper";

const SearchBar = ({
  placeholder = "Search...",
  value = "",
  onChangeText = () => {},
  debounce = 300, // milliseconds
}) => {
  const theme = useTheme();
  const [internalValue, setInternalValue] = useState(value);

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      onChangeText(internalValue);
    }, debounce);

    return () => clearTimeout(timer);
  }, [internalValue]);

  const handleChange = useCallback((text) => {
    setInternalValue(text);
  }, []);

  return (
    <View style={[styles.searchBar, { backgroundColor: theme.colors.button.gray }]}>
      <Search style={styles.icon} color={theme.colors.icon.gray} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text.gray}
        style={styles.input}
        value={internalValue}
        onChangeText={handleChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 12,
    // paddingVertical: 2,
    marginBottom: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
});

export default memo(SearchBar);
