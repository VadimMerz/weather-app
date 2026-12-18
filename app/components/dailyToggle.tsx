import { useWeatherStore } from "../store/weatherStore";

function DailyToggle() {
  const selectedWeather = useWeatherStore((state) => state.selectedWeather);
  const setSelectedWeather = useWeatherStore(
    (state) => state.setSelectedWeather,
  );

  const handleDailyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (
      e.target.value === "Hours" ||
      e.target.value === "Daily" ||
      e.target.value === "Hourly"
    ) {
      setSelectedWeather(e.target.value);
    }
  };
  return (
    <div className=" m-[5px]">
      <input
        onChange={handleDailyChange}
        className="m-[5px]"
        value="Hours"
        name="group2"
        type="radio"
        checked={selectedWeather === "Hours"}
      />
      Hours
      <input
        onChange={handleDailyChange}
        className="m-[5px]"
        value="Daily"
        name="group2"
        type="radio"
        checked={selectedWeather === "Daily"}
      />
      Daily
      <input
        onChange={handleDailyChange}
        className="m-[5px]"
        value="Hourly"
        name="group2"
        type="radio"
        checked={selectedWeather === "Hourly"}
      />
      Hourly
    </div>
  );
}

export { DailyToggle };
