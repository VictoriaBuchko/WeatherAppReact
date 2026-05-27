import { useState } from 'react'

const API_KEY = '2307959f9cccd95f229042bfdff19600'

export default function useWeatherFetch() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchWeather(city, country) {
    if (!city) return

    setLoading(true)
    setError(null)
    setWeather(null)

    const query = country ? `${city},${country}` : city
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric&lang=uk`

    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error('Місто не знайдено')
      const data = await res.json()

      const now = Date.now() / 1000
      const sunrise = data.sys.sunrise
      const sunset = data.sys.sunset

      let sunStatus = 'night'
      if (now >= sunrise && now < sunset) sunStatus = 'day'
      else if (now < sunrise) sunStatus = 'beforeSunrise'

      setWeather({
        city: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        feels: Math.round(data.main.feels_like),
        desc: data.weather[0].description,
        sunrise: new Date(sunrise * 1000).toLocaleTimeString('uk-UA', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        sunset: new Date(sunset * 1000).toLocaleTimeString('uk-UA', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        sunStatus,
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { weather, loading, error, fetchWeather }
}