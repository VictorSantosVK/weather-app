import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import WeatherStats from "../components/WeatherStats";
import HourlySection from "../components/HourlySection";
import ForecastSection from "../components/ForecastSection";
import LoadingOverlay from "../components/LoadingOverlay";

import { getWeatherByCity } from "../services/weatherService";
import { getWeatherIcon } from "../utils/weatherIcons";
import {
  buildHourlyMock,
  formatWind,
  getThemeByCondition,
} from "../utils/helpers";

export default function HomeScreen() {
  const [city, setCity] = useState("Recife");
  const [state, setState] = useState("PE");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [screenLoading, setScreenLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = async (customCity = city, customState = state) => {
    try {
      setError("");
      setLoading(true);

      const result = await getWeatherByCity(customCity, customState);
      setWeather(result);
    } catch (err: any) {
      setError(err.message || "Não foi possível carregar a previsão.");
      setWeather(null);
    } finally {
      setLoading(false);
      setScreenLoading(false);
    }
  };

  useEffect(() => {
    loadWeather("Recife", "PE");
  }, []);

  const handleSearch = () => {
    if (!city.trim() || !state.trim()) {
      setError("Informe cidade e UF para pesquisar.");
      return;
    }

    loadWeather(city.trim(), state.trim().toUpperCase());
  };

  const weatherIcon = useMemo(() => {
    return getWeatherIcon(weather?.condition_slug);
  }, [weather]);

  const theme = useMemo(() => {
    return getThemeByCondition(weather?.condition_slug);
  }, [weather]);

  const hourlyData = useMemo(() => {
    if (!weather) return [];
    return buildHourlyMock(weather.temp);
  }, [weather]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.card, { backgroundColor: theme.background }]}>
          <View style={[styles.topGlow, { backgroundColor: theme.highlight }]} />

          <SearchBar
            city={city}
            state={state}
            setCity={setCity}
            setState={setState}
            onSearch={handleSearch}
            disabled={loading}
          />

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => loadWeather(city, state)}
              >
                <Text style={styles.retryText}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {screenLoading ? (
            <View style={styles.initialLoading}>
              <Text style={styles.initialLoadingText}>
                Buscando previsão do tempo...
              </Text>
            </View>
          ) : weather ? (
            <>
              <WeatherCard
                city={weather.city}
                date={weather.date}
                icon={weatherIcon}
                temp={weather.temp}
                description={weather.description}
                max={weather.forecast?.[0]?.max}
                min={weather.forecast?.[0]?.min}
              />

              <WeatherStats
                rain={weather.rain || 0}
                humidity={weather.humidity || 0}
                wind={formatWind(weather.wind_speedy)}
                cardColor={theme.card}
              />

              <HourlySection
                hourly={hourlyData}
                cardColor={theme.card}
              />

              <ForecastSection
                forecast={weather.forecast?.slice(1, 6) || []}
                cardColor={theme.card}
              />
            </>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                Nenhum dado disponível no momento.
              </Text>
            </View>
          )}

          {loading && <LoadingOverlay />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#D9D9D9",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  card: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 34,
    padding: 20,
    minHeight: 760,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 10,
  },
  topGlow: {
    position: "absolute",
    top: -120,
    left: -40,
    right: -40,
    height: 260,
    borderBottomLeftRadius: 180,
    borderBottomRightRadius: 180,
    opacity: 0.32,
  },
  errorBox: {
    marginTop: 16,
    padding: 14,
    backgroundColor: "rgba(255, 77, 77, 0.18)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  errorText: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 20,
  },
  retryButton: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  retryText: {
    color: "#143D99",
    fontWeight: "700",
    fontSize: 13,
  },
  initialLoading: {
    paddingVertical: 120,
    alignItems: "center",
    justifyContent: "center",
  },
  initialLoadingText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyState: {
    paddingVertical: 80,
    alignItems: "center",
  },
  emptyText: {
    color: "#fff",
    fontSize: 15,
  },
});