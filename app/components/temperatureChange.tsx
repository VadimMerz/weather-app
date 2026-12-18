import type { WeatherData } from "../api";
import { useWeatherStore } from "../store/weatherStore";

function TemperatureChange({ weatherData }: { weatherData?: WeatherData }) {
  const tempF = weatherData
    ? (weatherData?.current.temperature_2m * 1.8 + 32).toFixed(1)
    : null;

  const apparentTempF = weatherData
    ? (weatherData?.current.apparent_temperature * 1.8 + 32).toFixed(1)
    : null;

  const temperatureUnit = useWeatherStore((state) => state.temperatureUnit);
  const selectedWeather = useWeatherStore((state) => state.selectedWeather);
  return (
    <>
      {temperatureUnit === "C" ? (
        <div>
          <p>Temperature: {weatherData?.current?.temperature_2m} °C</p>
          <p>
            Apparent temperature: {weatherData?.current?.apparent_temperature}{" "}
            °C
          </p>
        </div>
      ) : (
        <div>
          <p>Temperature: {tempF} °F</p>
          <p> Apparent temperature: {apparentTempF} °F</p>
        </div>
      )}
    </>
  );
}

export { TemperatureChange };
