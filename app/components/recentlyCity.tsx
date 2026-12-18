import { useWeatherStore } from "../store/weatherStore";

function RecentlyCity() {
  const setCity = useWeatherStore((state) => state.setCity);
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);
  const recentCities = useWeatherStore((state) => state.recentCities);
  const handleRecent = (city: string) => {
    setSelectedCity(city);
    setCity(city);
  };
  return (
    <div className="flex gap-[6px]">
      <h2>
        <strong>Recently Viewed:</strong>
      </h2>
      {recentCities.map((e) => (
        <button onClick={() => handleRecent(e)} key={e}>
          {e}
          {","}
        </button>
      ))}
    </div>
  );
}

export { RecentlyCity };
