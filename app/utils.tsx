import {
  CircleSlash,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudSun,
  Snowflake,
  Sun,
  SunMedium,
  Zap,
} from "lucide-react";

interface WeatherInfo {
  description: string;
  icon: React.ReactNode;
}

const weatherCode = (weather_code: number): WeatherInfo => {
  switch (weather_code) {
    case 0:
      return { description: "Clear", icon: <Sun /> };
    case 1:
      return { description: "Mostly clear", icon: <SunMedium /> };
    case 2:
      return { description: "Partly cloudy", icon: <CloudSun /> };
    case 3:
      return { description: "Cloudy", icon: <Cloud /> };
    case 45:
      return { description: "Fog", icon: <CloudFog /> };
    case 48:
      return { description: "Fog with rime", icon: <Snowflake /> };
    case 51:
      return { description: "Light drizzle", icon: <CloudDrizzle /> };
    case 53:
      return { description: "Moderate drizzle", icon: <CloudRain /> };
    case 55:
      return { description: "Heavy drizzle", icon: <CloudRainWind /> };
    case 56:
      return { description: "Light icy drizzle", icon: <CloudSnow /> };
    case 57:
      return { description: "Heavy freezing drizzle", icon: <CloudSnow /> };
    case 61:
      return { description: "Light rain", icon: <CloudDrizzle /> };
    case 63:
      return { description: "Moderate rain", icon: <CloudRain /> };
    case 65:
      return { description: "Heavy rain", icon: <CloudRainWind /> };
    case 66:
      return { description: "Light freezing rain", icon: <CloudHail /> };
    case 67:
      return { description: "Heavy freezing rain", icon: <CloudHail /> };
    case 71:
      return { description: "Light snow", icon: <CloudSnow /> };
    case 73:
      return { description: "Moderate snow", icon: <CloudSnow /> };
    case 75:
      return { description: "Heavy snow", icon: <Snowflake /> };
    case 77:
      return { description: "Snow pellets", icon: <CloudHail /> };
    case 80:
      return { description: "Light rain showers", icon: <CloudDrizzle /> };
    case 81:
      return { description: "Moderate rain showers", icon: <CloudRain /> };
    case 82:
      return { description: "Violent rain showers", icon: <CloudRainWind /> };
    case 85:
      return { description: "Light snow showers", icon: <CloudSnow /> };
    case 86:
      return { description: "Heavy snow showers", icon: <Snowflake /> };
    case 95:
      return { description: "Thunderstorm", icon: <CloudLightning /> };
    case 96:
      return {
        description: "Thunderstorm with small hail",
        icon: <CloudHail />,
      };
    case 97:
      return { description: "Strong thunderstorm", icon: <Zap /> };
    case 99:
      return {
        description: "Thunderstorm with heavy hail",
        icon: <CloudHail />,
      };

    default:
      return { description: "Unknown code", icon: <CircleSlash /> };
  }
};

export { weatherCode };
