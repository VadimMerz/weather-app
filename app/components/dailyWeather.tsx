import type { WeatherDailyData } from "@/app/api";
import { weatherCode } from "@/app/utils";
import { useWeatherStore } from "../store/weatherStore";

function DailyWeather({ dailyData }: { dailyData: WeatherDailyData }) {
  const weatherDesc = dailyData.daily.weather_code.map((e) => weatherCode(e));
  const temperatureUnit = useWeatherStore((state) => state.temperatureUnit);
  const dailyTempFMin: string[] = dailyData.daily.temperature_2m_min.map((e) =>
    (e * 1.8 + 32).toFixed(1),
  );
  const dailyTempFMax: string[] = dailyData.daily.temperature_2m_max.map((e) =>
    (e * 1.8 + 32).toFixed(1),
  );
  return (
    <div className="flex  ">
      {dailyData.daily.time.map((e, i) => (
        <div
          className="outline-offset-2 outline-double m-[10px] shadow-xl/30 w-[150px]"
          key={e}
        >
          <p>{e}</p>
          {temperatureUnit === "C" ? (
            <>
              <p>Min temperature: {dailyData.daily.temperature_2m_min[i]} °C</p>
              <p>Max temperature: {dailyData.daily.temperature_2m_max[i]} °C</p>
            </>
          ) : (
            <>
              <p>Min temperature: {dailyTempFMin[i]} °F</p>
              <p>Max temperature: {dailyTempFMax[i]} °F</p>
            </>
          )}
          <p>
            {weatherDesc[i].description}
            {weatherDesc[i].icon}
          </p>
        </div>
      ))}
    </div>
  );
}

export { DailyWeather };
