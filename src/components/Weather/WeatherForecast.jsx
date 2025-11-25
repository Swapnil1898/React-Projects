import useFetch from "../../hooks/useFetch";

export default function Forecast() {
  const { data } = useFetch(
    "https://api.openweathermap.org/data/2.5/forecast?q=Mumbai&appid=67679927af4483dea58abbc8a26a28b3&units=metric"
  );

  console.log("Forecast API Data:", data); // DEBUG

  if (!data) return <h2>Loading forecast...</h2>;

  if (!data.list) return <h2>API Error: No forecast found</h2>;

  return (
    <div>
      <h2>Weekly Forecast</h2>

      {data.list.slice(0, 7).map((item, i) => (
        <p key={i}>{item.main.temp}°C</p>
      ))}
    </div>
  );
}
