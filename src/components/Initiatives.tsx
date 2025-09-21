import type { Initiative } from '../services/dashboardApi'

interface InitiativesProps {
  items: Initiative[]
}

const statusCopy: Record<Initiative['status'], string> = {
  'on-track': 'On Track',
  'at-risk': 'At Risk',
  'off-track': 'Off Track'
}

export const Initiatives = ({ items }: InitiativesProps) => {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Strategische Initiativen</h2>
          <p>Quartalsziele und Programmdurchsatz</p>
        </div>
      </div>
      <ul className="initiative-list">
        {items.map((initiative) => (
          <li key={initiative.id}>
            <div className="initiative-list__head">
              <div>
                <h3>{initiative.title}</h3>
                <p>{initiative.focus}</p>
              </div>
              <span className={`status-chip status-chip--${initiative.status}`}>
                {statusCopy[initiative.status]}
              </span>
            </div>
            <footer>
              <div className="progress" aria-label={`Fortschritt ${initiative.progress}%`}>
                <span style={{ width: `${initiative.progress}%` }} />
              </div>
              <div className="initiative-meta">
                <span>Owner: {initiative.owner}</span>
                <span>{initiative.progress}% abgeschlossen</span>
              </div>
            </footer>
          </li>
        ))}
      </ul>
    </div>
  )
}
