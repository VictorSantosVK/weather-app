export const getWeatherIcon = (conditionSlug?: string) => {
  switch (conditionSlug) {
    case "storm":
      return "⛈️";
    case "snow":
      return "❄️";
    case "hail":
      return "🌨️";
    case "rain":
      return "🌧️";
    case "fog":
      return "🌫️";
    case "clear_day":
      return "☀️";
    case "clear_night":
      return "🌙";
    case "cloud":
      return "☁️";
    case "cloudly_day":
      return "🌤️";
    case "cloudly_night":
      return "☁️";
    case "none_day":
      return "🌤️";
    case "none_night":
      return "🌙";
    default:
      return "⛅";
  }
};