import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { getWeatherIcon } from "../utils/weatherIcons";
import { translateWeekday } from "../utils/weatherText";

type ForecastItem = {
  weekday: string;
  condition: string;
  max: number;
  min: number;
};

type Props = {
  forecast: ForecastItem[];
  cardColor: string;
};

export default function ForecastSection({ forecast, cardColor }: Props) {
  return (
    <View style={[styles.container, { backgroundColor: cardColor }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Próxima previsão</Text>
        <Text style={styles.calendar}>📅</Text>
      </View>

      {forecast.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.day}>{translateWeekday(item.weekday)}</Text>
          <Text style={styles.icon}>{getWeatherIcon(item.condition)}</Text>
          <Text style={styles.temp}>
            {item.max}° <Text style={styles.min}>{item.min}°</Text>
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    borderRadius: 22,
    padding: 16,
    marginBottom: 6,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  calendar: {
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  day: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    width: 90,
  },
  icon: {
    fontSize: 20,
  },
  temp: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  min: {
    color: "rgba(255,255,255,0.55)",
  },
});