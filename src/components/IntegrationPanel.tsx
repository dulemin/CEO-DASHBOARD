import { useState } from 'react'
import type { Integration } from '../services/dashboardApi'

interface IntegrationPanelProps {
  integrations: Integration[]
  onRunIntegration: (integrationId: string) => Promise<string | null>
}

const statusCopy: Record<Integration['status'], string> = {
  connected: 'Verbunden',
  'action-required': 'Aktion benötigt',
  'coming-soon': 'In Planung'
}

const formatLastSynced = (value: string) => {
  if (value === 'N/A') {
    return 'Noch keine Verbindung'
  }

  try {
    return new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'short',
      timeStyle: 'short'
    }).format(new Date(value))
  } catch {
    return value
  }
}

export const IntegrationPanel = ({ integrations, onRunIntegration }: IntegrationPanelProps) => {
  const [message, setMessage] = useState<string>('')
  const [pending, setPending] = useState<string | null>(null)

  const handleClick = async (integrationId: string) => {
    setPending(integrationId)
    const response = await onRunIntegration(integrationId)
    if (response) {
      setMessage(response)
    }
    setPending(null)
  }

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Integrationen & APIs</h2>
          <p>Verbinde vorhandene Systeme oder starte neue Daten-Streams</p>
        </div>
        {message && <span className="panel__message">{message}</span>}
      </div>
      <ul className="integration-grid">
        {integrations.map((integration) => (
          <li key={integration.id}>
            <header>
              <h3>{integration.name}</h3>
              <span className={`status-chip status-chip--${integration.status}`}>
                {statusCopy[integration.status]}
              </span>
            </header>
            <p>{integration.description}</p>
            <footer>
              <span className="integration-meta">
                Zuletzt synchronisiert: {formatLastSynced(integration.lastSynced)}
              </span>
              <button
                type="button"
                onClick={() => handleClick(integration.id)}
                disabled={pending === integration.id}
              >
                {pending === integration.id ? 'Verarbeite…' : integration.status === 'connected' ? 'Sync starten' : 'Integration konfigurieren'}
              </button>
            </footer>
          </li>
        ))}
      </ul>
    </div>
  )
}
