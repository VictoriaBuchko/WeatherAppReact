import { useState } from 'react'
import useWeatherFetch from './hooks/useWeatherFetch'
import useSettingsStore from './store/settingsStore'
import WeatherForm from './components/WeatherForm'
import WeatherCard from './components/WeatherCard'
import Settings from './components/Settings'
import './App.css'

export default function App() {
  const { weather, loading, error, fetchWeather } = useWeatherFetch()
  const { textColor, bgColor } = useSettingsStore()
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div
      className="page"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <h1 className="title">Погода</h1>

      <WeatherForm onSearch={fetchWeather} />

      {loading && <p className="status-text">Завантаження...</p>}
      {error && <p className="status-text status-text--error">{error}</p>}

      <WeatherCard weather={weather} />

      <button
        className="btn btn--secondary"
        onClick={() => setShowSettings((v) => !v)}
        style={{ marginTop: '24px' }}
      >
        Налаштування
      </button>

      {showSettings && (
        <Settings currentCity={weather?.city} />
      )}
    </div>
  )
}