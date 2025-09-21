import type { DepartmentPulse } from '../services/dashboardApi'

interface DepartmentHealthProps {
  departments: DepartmentPulse[]
}

const sentimentCopy: Record<DepartmentPulse['sentiment'], string> = {
  positive: 'Positiv',
  neutral: 'Neutral',
  negative: 'Negativ'
}

export const DepartmentHealth = ({ departments }: DepartmentHealthProps) => {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Team Health Radar</h2>
          <p>Pulse-Checks und Fokus für jedes Leadership-Team</p>
        </div>
      </div>
      <ul className="department-grid">
        {departments.map((department) => (
          <li key={department.id}>
            <header>
              <h3>{department.name}</h3>
              <span>{sentimentCopy[department.sentiment]}</span>
            </header>
            <div className="gauge" aria-label={`Team Gesundheit ${department.health} von 100`}>
              <span style={{ width: `${department.health}%` }} />
              <strong>{department.health}</strong>
            </div>
            <p>{department.focus}</p>
            <footer>Leitung: {department.leader}</footer>
          </li>
        ))}
      </ul>
    </div>
  )
}
