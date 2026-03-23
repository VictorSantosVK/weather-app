export const getWeatherDescriptionPt = (conditionSlug?: string) => {
  switch (conditionSlug) {
    case "storm":
      return "Tempestade";
    case "snow":
      return "Neve";
    case "hail":
      return "Granizo";
    case "rain":
      return "Chuva";
    case "fog":
      return "Neblina";
    case "clear_day":
      return "Ensolarado";
    case "clear_night":
      return "Noite limpa";
    case "cloud":
      return "Nublado";
    case "cloudly_day":
      return "Parcialmente nublado";
    case "cloudly_night":
      return "Noite nublada";
    case "none_day":
      return "Tempo aberto";
    case "none_night":
      return "Noite estável";
    default:
      return "Clima indefinido";
  }
};

export const translateWeekday = (weekday?: string) => {
  switch (weekday) {
    case "Seg":
      return "Seg";
    case "Ter":
      return "Ter";
    case "Qua":
      return "Qua";
    case "Qui":
      return "Qui";
    case "Sex":
      return "Sex";
    case "Sáb":
      return "Sáb";
    case "Dom":
      return "Dom";
    default:
      return weekday || "";
  }
};