"use client";
import { useWeatherStore } from "./store/weatherStore";
import {
  getCityCoordinate,
  getWeatherDailyForecast,
  getWeatherForecast,
  getWeatherHourlyForecast,
} from "./api";
import { useQuery } from "@tanstack/react-query";
import { TemperatureToggle } from "./components/temperatureToggle";
import { WeatherDetails } from "./components/weatherDetails";
import { SearchCity } from "./components/searchCity";
import { RecentlyCity } from "./components/recentlyCity";
import { DailyWeather } from "./components/dailyWeather";
import { DailyToggle } from "./components/dailyToggle";
import { TemperatureChange } from "./components/temperatureChange";
import { HourlyWeather } from "./components/hourlyWeather";

export default function Home() {
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const selectedWeather = useWeatherStore((state) => state.selectedWeather);

  const { data, isError, error, isPending, isLoading } = useQuery({
    queryKey: ["cities", selectedCity],
    queryFn: () => getCityCoordinate(selectedCity),
    enabled: selectedCity ? true : false,
    staleTime: 604800000,
  });

  const latitude = data?.results?.[0]?.latitude;
  const longitude = data?.results?.[0]?.longitude;

  const {
    data: weatherData,
    isLoading: weatherLoading,
    isError: isWeatherError,
    error: weatherError,
  } = useQuery({
    queryKey: ["weather", latitude, longitude],
    queryFn: () => getWeatherForecast(latitude!, longitude!),
    enabled: latitude !== undefined && longitude !== undefined ? true : false,
    staleTime: 3600000,
    refetchInterval: 3600000,
    refetchIntervalInBackground: false,
  });
  const {
    data: hourlyData,
    isLoading: hourlyLoading,
    isError: isHourlyError,
    error: hourlyError,
  } = useQuery({
    queryKey: ["hourly", latitude, longitude],
    queryFn: () => getWeatherHourlyForecast(latitude!, longitude!),
    enabled: latitude !== undefined && longitude !== undefined ? true : false,
    staleTime: 3600000,
    refetchInterval: 3600000,
    refetchIntervalInBackground: false,
  });

  const {
    data: dailyData,
    isLoading: dailyIsLoading,
    isError: dailyIsError,
    error: dailyError,
  } = useQuery({
    queryKey: ["daily", latitude, longitude],
    queryFn: () => getWeatherDailyForecast(latitude!, longitude!),
    enabled: latitude !== undefined && longitude !== undefined ? true : false,
    staleTime: 21600000,
    refetchInterval: 21600000,
    refetchIntervalInBackground: false,
  });

  return (
    <div className="border-3 border-sky-500 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-min border-3 rounded-xl ">
        <h1 className="text-center">
          <strong>Weather app</strong>
        </h1>
        <div>
          <DailyToggle />
        </div>
        <SearchCity />
        {isLoading
          ? "Loading city..."
          : isPending
            ? " "
            : isError
              ? error.message
              : data?.results?.length === 0 || data === null
                ? "City is not found"
                : data?.results?.map((e) => (
                    <p
                      className="pl-[5px]"
                      key={`${e.latitude}+ ${e.longitude}`}
                    >
                      {e.name} {e.latitude} {e.longitude}
                    </p>
                  ))}
        <div className="pl-[5px]">
          <RecentlyCity />
          <div>
            <hr />
            {selectedWeather === "Hours" ? (
              weatherLoading ? (
                "Weather loading"
              ) : isWeatherError ? (
                weatherError.message
              ) : weatherData ? (
                <>
                  <TemperatureToggle />
                  <TemperatureChange weatherData={weatherData} />
                  <WeatherDetails weatherData={weatherData} />
                </>
              ) : (
                "Weather loading"
              )
            ) : selectedWeather === "Daily" ? (
              dailyIsLoading ? (
                "Weather loading"
              ) : dailyIsError ? (
                dailyError.message
              ) : dailyData ? (
                <>
                  <TemperatureToggle />
                  <DailyWeather dailyData={dailyData} />
                </>
              ) : (
                "Weather loading"
              )
            ) : selectedWeather === "Hourly" ? (
              hourlyLoading ? (
                "Weather loading"
              ) : isHourlyError ? (
                hourlyError.message
              ) : hourlyData ? (
                <>
                  <TemperatureToggle />
                  <HourlyWeather hourlyWeather={hourlyData} />
                </>
              ) : (
                "Weather loading"
              )
            ) : (
              "Weather not found"
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
