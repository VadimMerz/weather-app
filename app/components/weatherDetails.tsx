import type { WeatherData } from "../api";
import { weatherCode } from "../utils";

function WeatherDetails({ weatherData }: { weatherData: WeatherData }) {
  const weatherDesc = weatherCode(weatherData.current.weather_code);

  return (
    <>
      <p>Wind speed: {weatherData.current?.wind_speed_10m} km/h</p>
      <span>{weatherDesc.description}</span>
      <span>{weatherDesc.icon}</span>
      <p>Cloud cover: {weatherData.current?.cloud_cover}% </p>
      <p>Precipitation: {weatherData.current?.precipitation}mm </p>
      <p>Rain: {weatherData.current.rain}mm </p>
      <p>Relative humidity: {weatherData.current?.relative_humidity_2m}% </p>
      <p>Atmospheric pressure: {weatherData.current?.pressure_msl} hPa </p>
    </>
  );
}

export { WeatherDetails };
