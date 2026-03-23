import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  rain: number;
  humidity: number;
  wind: string;
  cardColor: string;
};

export default function WeatherStats({ rain, humidity, wind, cardColor }: Props) {
  return (
    <View style={[styles.container, { backgroundColor: cardColor }]}>
      <View style={styles.item}>
        <Text style={styles.icon}>🌧️</Text>
        <Text style={styles.value}>{rain}%</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>💧</Text>
        <Text style={styles.value}>{humidity}%</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>💨</Text>
        <Text style={styles.value}>{wind}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 22,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  icon: {
    fontSize: 13,
  },
  value: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
});