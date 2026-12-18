import { useWeatherStore } from "../store/weatherStore";

function TemperatureToggle() {
  const temperatureUnit = useWeatherStore((state) => state.temperatureUnit);
  const setTemperatureUnit = useWeatherStore(
    (state) => state.setTemperatureUnit,
  );

  const handleChangeTemp = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "C" || e.target.value === "F") {
      setTemperatureUnit(e.target.value);
    }
  };

  return (
    <div>
      <input
        onChange={handleChangeTemp}
        value="C"
        name="group1"
        type="radio"
        checked={temperatureUnit === "C"}
      />{" "}
      °C
      <input
        onChange={handleChangeTemp}
        value="F"
        name="group1"
        type="radio"
        checked={temperatureUnit === "F"}
      />{" "}
      °F
    </div>
  );
}

export { TemperatureToggle };
