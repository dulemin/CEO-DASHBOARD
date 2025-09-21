interface HeaderProps {
  onRefresh: () => void
  loading: boolean
  asOf?: string
}

const formatTimestamp = (iso?: string) => {
  if (!iso) return 'Aktualisierung ausstehend'
  try {
    const date = new Date(iso)
    return new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date)
  } catch {
    return iso
  }
}

export const Header = ({ onRefresh, loading, asOf }: HeaderProps) => {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <p className="app-header__eyebrow">Aurora Intelligence Suite</p>
        <h1>CEO Command Center</h1>
        <p className="app-header__timestamp">Aktualisiert: {formatTimestamp(asOf)}</p>
      </div>
      <div className="app-header__actions">
        <label className="app-header__search" aria-label="Global Suche">
          <span aria-hidden="true">🔍</span>
          <input type="search" placeholder="Berichte, Teams, Kennzahlen durchsuchen" />
        </label>
        <button className="ghost-button" type="button">
          + Executive Briefing
        </button>
        <button className="primary-button" type="button" onClick={onRefresh} disabled={loading}>
          {loading ? 'Aktualisiere…' : 'Daten aktualisieren'}
        </button>
      </div>
    </header>
  )
}
