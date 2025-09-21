const NAV_ITEMS = [
  'Übersicht',
  'Finanzen',
  'Vertrieb',
  'Operations',
  'People',
  'Produkt',
  'Investoren',
  'Integrationen'
]

export const Sidebar = () => {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar__logo">AURORA</div>
      <nav aria-label="Hauptnavigation">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <button type="button" className={item === 'Übersicht' ? 'active' : undefined}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <footer>
        <p>API-ready</p>
        <small>Verbinde CRM, ERP oder Data Warehouse in Minuten.</small>
      </footer>
    </aside>
  )
}
