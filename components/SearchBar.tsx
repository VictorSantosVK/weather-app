import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  city: string;
  state: string;
  setCity: (value: string) => void;
  setState: (value: string) => void;
  onSearch: () => void;
  disabled: boolean;
};

export default function SearchBar({
  city,
  state,
  setCity,
  setState,
  onSearch,
  disabled,
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.cityInput}
        placeholder="Cidade"
        placeholderTextColor="rgba(255,255,255,0.75)"
        value={city}
        onChangeText={setCity}
      />

      <TextInput
        style={styles.stateInput}
        placeholder="UF"
        placeholderTextColor="rgba(255,255,255,0.75)"
        value={state}
        onChangeText={(text) => setState(text.toUpperCase())}
        maxLength={2}
      />

      <TouchableOpacity
        style={[styles.button, disabled && styles.buttonDisabled]}
        onPress={onSearch}
        disabled={disabled}
      >
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  cityInput: {
    flex: 1,
    height: 48,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 14,
    paddingHorizontal: 14,
    color: "#fff",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  stateInput: {
    width: 58,
    height: 48,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 14,
    paddingHorizontal: 12,
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  button: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#143D99",
    fontWeight: "700",
    fontSize: 14,
  },
});