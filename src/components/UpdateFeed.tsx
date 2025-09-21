import type { ExecutiveUpdate } from '../services/dashboardApi'

interface UpdateFeedProps {
  updates: ExecutiveUpdate[]
}

const typeLabel: Record<ExecutiveUpdate['type'], string> = {
  finance: 'Finanzen',
  operations: 'Operations',
  people: 'People',
  market: 'Markt'
}

const impactEmoji: Record<ExecutiveUpdate['impact'], string> = {
  positive: '🟢',
  neutral: '🟡',
  negative: '🔴'
}

const formatTime = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'short',
      timeStyle: 'short'
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export const UpdateFeed = ({ updates }: UpdateFeedProps) => {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Executive Updates</h2>
          <p>Signale aus Finanzen, Operations & Markt</p>
        </div>
      </div>
      <ul className="update-feed">
        {updates.map((update) => (
          <li key={update.id}>
            <div className="update-feed__meta">
              <span>{impactEmoji[update.impact]}</span>
              <span>{typeLabel[update.type]}</span>
              <time dateTime={update.timestamp}>{formatTime(update.timestamp)}</time>
            </div>
            <h3>{update.title}</h3>
            <p>{update.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
