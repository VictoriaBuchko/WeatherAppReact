export default function WeatherCard({ weather }) {
  if (!weather) return null

  function getSunIcon(status) {
    if (status === 'day') return '☀️'
    if (status === 'night') return '🌙'
    return '🌅'
  }

  return (
    <div className="weather-card">
      <h2 className="weather-city">
        {weather.city}, {weather.country} {getSunIcon(weather.sunStatus)}
      </h2>
      <p className="weather-temp">{weather.temp}°C</p>
      <p className="weather-desc">{weather.desc}</p>
      <div className="weather-details">
        <p>Відчувається як: {weather.feels}°C</p>
        <p>Схід сонця: {weather.sunrise}</p>
        <p>Захід сонця: {weather.sunset}</p>
      </div>
    </div>
  )
}