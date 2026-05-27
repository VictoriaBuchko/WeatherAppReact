import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useSettingsStore = create(
  persist(
    (set) => ({
      favoriteCity: '',
      textColor: '#ffffff',
      bgColor: '#1a1a2e',

      setFavoriteCity: (city) => set({ favoriteCity: city }),
      setTextColor: (color) => set({ textColor: color }),
      setBgColor: (color) => set({ bgColor: color }),
    }),
    {
      name: 'weather-settings',
    }
  )
)

export default useSettingsStore