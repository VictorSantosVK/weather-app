export const getThemeByCondition = (conditionSlug?: string) => {
  switch (conditionSlug) {
    case "rain":
    case "storm":
    case "hail":
      return {
        background: "#163B8F",
        highlight: "#0D235E",
        card: "rgba(10, 61, 161, 0.30)",
      };

    case "clear_day":
    case "none_day":
    case "cloudly_day":
      return {
        background: "#49B7F3",
        highlight: "#2A8DDB",
        card: "rgba(255,255,255,0.18)",
      };

    case "clear_night":
    case "cloudly_night":
      return {
        background: "#1B3C88",
        highlight: "#0F245C",
        card: "rgba(255,255,255,0.12)",
      };

    default:
      return {
        background: "#2457C5",
        highlight: "#17357D",
        card: "rgba(255,255,255,0.12)",
      };
  }
};

export const formatWind = (windSpeedy?: string) => {
  if (!windSpeedy) return "0 km/h";
  return windSpeedy;
};

export const buildHourlyMock = (currentTemp: number) => {
  return [
    { time: "15:00", temp: currentTemp + 1, icon: "⛅" },
    { time: "16:00", temp: currentTemp, icon: "🌤️" },
    { time: "17:00", temp: currentTemp - 1, icon: "☁️" },
    { time: "18:00", temp: currentTemp - 2, icon: "🌙" },
  ];
};