import useSettingsStore from '../store/settingsStore'

export default function Settings({ currentCity }) {
  const { favoriteCity, textColor, bgColor, setFavoriteCity, setTextColor, setBgColor } =
    useSettingsStore()

  return (
    <div className="settings">
      <h3 className="settings-title">Налаштування</h3>

      <div className="settings-row">
        <label>Улюблене місто:</label>
        <div className="settings-favorite">
          <span>{favoriteCity || 'не вибрано'}</span>
          {currentCity && (
            <button
              className="btn btn--small"
              onClick={() => setFavoriteCity(currentCity)}
            >
              Зберегти {currentCity}
            </button>
          )}
          {favoriteCity && (
            <button
              className="btn btn--small btn--danger"
              onClick={() => setFavoriteCity('')}
            >
              Очистити
            </button>
          )}
        </div>
      </div>

      <div className="settings-row">
        <label>Колір тексту:</label>
        <input
          type="color"
          value={textColor}
          onChange={(e) => setTextColor(e.target.value)}
        />
      </div>

      <div className="settings-row">
        <label>Колір фону:</label>
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </div>
    </div>
  )
}