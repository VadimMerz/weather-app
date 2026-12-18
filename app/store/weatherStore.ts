import { create } from "zustand";

type WeatherStore = {
  city: string;
  selectedCity: string;
  temperatureUnit: "C" | "F";
  recentCities: string[];
  selectedWeather: "Hours" | "Daily" | "Hourly";
};

type Action = {
  setCity: (city: WeatherStore["city"]) => void;
  setSelectedCity: (selectedCity: WeatherStore["selectedCity"]) => void;
  setTemperatureUnit: (
    temperatureUnit: WeatherStore["temperatureUnit"],
  ) => void;
  setRecentCities: (recentCity: WeatherStore["recentCities"]) => void;
  setSelectedWeather: (
    selectedWeather: WeatherStore["selectedWeather"],
  ) => void;
};

type Store = Action & WeatherStore;

const useWeatherStore = create<Store>()((set) => ({
  city: "",
  selectedCity: "",
  temperatureUnit: "C",
  recentCities: [],
  selectedWeather: "Hours",
  setCity: (city) => set(() => ({ city: city })),
  setSelectedCity: (selectedCity) =>
    set(() => ({ selectedCity: selectedCity })),
  setTemperatureUnit: (temperatureUnit) =>
    set(() => ({ temperatureUnit: temperatureUnit })),
  setRecentCities: (recentCities) =>
    set(() => ({ recentCities: recentCities })),
  setSelectedWeather: (selectedWeather) =>
    set(() => ({ selectedWeather: selectedWeather })),
}));

export { useWeatherStore };
