import axios from "axios";

interface CityData {
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface GeocodingResponse {
  results?: CityData[];
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  current: {
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation?: number;
    rain?: number;
    cloud_cover?: number;
    pressure_msl: number;
  };
  timezone: string;
}

export interface WeatherDailyData {
  latitude: number;
  longitude: number;
  daily: {
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    time: string[];
  };

  timezone: string;
}
export interface WeatherHourlyData {
  latitude: number;
  longitude: number;
  hourly: {
    weather_code: number[];
    temperature_2m: number[];
    time: string[];
  };

  timezone: string;
}

const getCityCoordinate = async (name: string) => {
  const response = await axios.get<GeocodingResponse>(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      params: { name: name, count: 5, language: "uk" },
    },
  );
  if (response.data.results && response.data.results.length !== 0) {
    return response.data;
  } else {
    return null;
  }
};

const getWeatherForecast = async (latitude: number, longitude: number) => {
  const response = await axios.get<WeatherData>(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: latitude,
        longitude: longitude,
        current:
          "temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,apparent_temperature,precipitation,rain,cloud_cover,pressure_msl",
        timezone: "auto",
      },
    },
  );

  return response.data;
};
const getWeatherDailyForecast = async (latitude: number, longitude: number) => {
  const response = await axios.get<WeatherDailyData>(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: latitude,
        longitude: longitude,
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
      },
    },
  );

  return response.data;
};
const getWeatherHourlyForecast = async (
  latitude: number,
  longitude: number,
) => {
  const response = await axios.get<WeatherHourlyData>(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: latitude,
        longitude: longitude,
        hourly: "weather_code,temperature_2m",
        timezone: "auto",
        forecast_days: 1,
      },
    },
  );

  return response.data;
};

export {
  getCityCoordinate,
  getWeatherForecast,
  getWeatherDailyForecast,
  getWeatherHourlyForecast,
};
