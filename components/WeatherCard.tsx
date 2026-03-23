import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  city: string;
  date: string;
  icon: string;
  temp: number;
  description: string;
  max: number;
  min: number;
};

export default function WeatherCard({
  city,
  date,
  icon,
  temp,
  description,
  max,
  min,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.city}>📍 {city}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.temp}>{temp}°</Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.maxMin}>
        Max.: {max}°   Min.: {min}°
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 16,
  },
  topRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  city: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  date: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  icon: {
    fontSize: 84,
    marginTop: 12,
    marginBottom: 8,
  },
  temp: {
    color: "#fff",
    fontSize: 58,
    fontWeight: "300",
    lineHeight: 66,
  },
  description: {
    color: "#fff",
    fontSize: 15,
    marginTop: 4,
    textTransform: "capitalize",
  },
  maxMin: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 14,
    marginTop: 6,
  },
});