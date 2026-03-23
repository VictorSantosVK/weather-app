import React from "react";
import { View, Text, StyleSheet } from "react-native";

type HourlyItem = {
  time: string;
  temp: number;
  icon: string;
};

type Props = {
  hourly: HourlyItem[];
  cardColor: string;
};

export default function HourlySection({ hourly, cardColor }: Props) {
  return (
    <View style={[styles.container, { backgroundColor: cardColor }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Today</Text>
        <Text style={styles.date}>Hoje</Text>
      </View>

      <View style={styles.row}>
        {hourly.map((item, index) => (
          <View key={index} style={[styles.card, index === 2 ? styles.activeCard : null]}>
            <Text style={styles.temp}>{item.temp}°C</Text>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    borderRadius: 22,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  date: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 13,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    width: "23%",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 16,
  },
  activeCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  temp: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 10,
  },
  icon: {
    fontSize: 22,
    marginBottom: 10,
  },
  time: {
    color: "#fff",
    fontSize: 13,
  },
});