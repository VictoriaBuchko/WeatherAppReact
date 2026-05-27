import { useState } from 'react'
import useSettingsStore from '../store/settingsStore'

export default function WeatherForm({ onSearch }) {
  const favoriteCity = useSettingsStore((s) => s.favoriteCity)
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!city.trim()) return
    onSearch(city.trim(), country.trim())
  }

  function handleFavorite() {
    if (!favoriteCity) return
    onSearch(favoriteCity, '')
    setCity(favoriteCity)
    setCountry('')
  }

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Місто"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <input
        className="input"
        type="text"
        placeholder="Країна або код (UA, DE...)"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <button className="btn" type="submit">
        Показати погоду
      </button>
      {favoriteCity && (
        <button className="btn btn--secondary" type="button" onClick={handleFavorite}>
          {favoriteCity}
        </button>
      )}
    </form>
  )
}