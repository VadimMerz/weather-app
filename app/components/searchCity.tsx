import { useWeatherStore } from "../store/weatherStore";

function SearchCity() {
  const city = useWeatherStore((state) => state.city);
  const setCity = useWeatherStore((state) => state.setCity);
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);
  const recentCities = useWeatherStore((state) => state.recentCities);
  const setRecentCities = useWeatherStore((state) => state.setRecentCities);
  const handleClick = () => {
    if (city === "" || !city.trim()) {
      alert("Select a city");
    } else {
      setSelectedCity(city.trim());
      if (!recentCities.includes(city.trim())) {
        const newCity: string[] = [city.trim(), ...recentCities];
        setRecentCities(newCity);
      }
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  return (
    <div className="flex gap-x-[15px] items-center justify-center pl-[5px]">
      <input
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleClick();
          }
        }}
        className="border flex-1 pl-[5px]"
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={handleChange}
      />
      <button onClick={handleClick} className="btn-primary border">
        Search
      </button>
    </div>
  );
}

export { SearchCity };
