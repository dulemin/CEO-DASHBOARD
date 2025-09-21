import type { OperationTask } from '../services/dashboardApi'

interface OperationsListProps {
  tasks: OperationTask[]
}

const statusLabel: Record<OperationTask['status'], string> = {
  'on-track': 'On Track',
  behind: 'Verzögert',
  blocked: 'Blockiert'
}

export const OperationsList = ({ tasks }: OperationsListProps) => {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Operations-Fokus</h2>
          <p>Kritische Programme der nächsten 30 Tage</p>
        </div>
      </div>
      <ul className="operations-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.owner}</p>
            </div>
            <div className="operations-meta">
              <span className={`status-chip status-chip--${task.status}`}>{statusLabel[task.status]}</span>
              <span>{task.eta}</span>
              <span>Confidence {task.confidence}%</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
