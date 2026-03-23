import axios from "axios";
import { Platform } from "react-native";

const api = axios.create({
  baseURL: "https://api.hgbrasil.com",
  timeout: 10000,
});

export const getWeatherByCity = async (city: string) => {
  try {
    const response = await api.get("/weather", {
      params: {
        key: "ba94c742",
        city_name: city,
      },
    });

    if (!response.data || !response.data.results) {
      throw new Error("Resposta inválida da API.");
    }

    return response.data.results;
  } catch (error: any) {
    if (Platform.OS === "web") {
      throw new Error(
        "A API HG Brasil bloqueia requisições no navegador. Use o Expo Go no celular ou um emulador."
      );
    }

    if (error.response) {
      throw new Error("Não foi possível consultar a API do clima.");
    }

    if (error.request) {
      throw new Error("Sem resposta do servidor. Verifique sua conexão.");
    }

    throw new Error(error.message || "Erro inesperado ao buscar o clima.");
  }
};