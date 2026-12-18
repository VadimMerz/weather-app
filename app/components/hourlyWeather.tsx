import type { WeatherHourlyData } from "../api";
import { useWeatherStore } from "../store/weatherStore";
import { weatherCode } from "../utils";

function HourlyWeather({
  hourlyWeather,
}: {
  hourlyWeather: WeatherHourlyData;
}) {
  const temperatureUnit = useWeatherStore((state) => state.temperatureUnit);
  const hourlyTempF: string[] = hourlyWeather.hourly.temperature_2m.map((e) =>
    (e * 1.8 + 32).toFixed(1),
  );
  const weatherDesc = hourlyWeather.hourly.weather_code.map((e) =>
    weatherCode(e),
  );
  const hourlyTime = hourlyWeather.hourly.time
    .map((e) => e.slice(11).slice(0, 2))
    .findIndex(
      (e) =>
        +e ===
        +Intl.DateTimeFormat("uk-UA", {
          timeZone: hourlyWeather.timezone,
          hour: "2-digit",
          hourCycle: "h23",
        }).format(new Date()),
    );

  return (
    <>
      <div className="flex overflow-x-auto flex-nowrap shrink-0 ">
        {hourlyWeather.hourly.time.map((e, i) =>
          i >= hourlyTime && hourlyTime !== -1 ? (
            <div
              className="outline-offset-2 outline-double m-[10px] shadow-xl/30"
              key={e}
            >
              <p>{e.slice(11)}</p>
              {temperatureUnit === "C" ? (
                <>
                  <p>
                    Temperature: {hourlyWeather.hourly.temperature_2m[i]} °C
                  </p>
                </>
              ) : (
                <>
                  <p>Temperature: {hourlyTempF[i]} °F</p>
                </>
              )}
              <p>
                {weatherDesc[i].description}
                {weatherDesc[i].icon}
              </p>
            </div>
          ) : null,
        )}
      </div>
    </>
  );
}

export { HourlyWeather };
