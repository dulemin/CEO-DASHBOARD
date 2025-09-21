import type { PipelineDeal } from '../services/dashboardApi'

interface PipelineTableProps {
  deals: PipelineDeal[]
}

const formatMillion = (value: number) => `€${value.toFixed(1)}M`

export const PipelineTable = ({ deals }: PipelineTableProps) => {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h2>Strategische Pipeline</h2>
          <p>Fokus auf Enterprise-Opportunitäten & Abschlusswahrscheinlichkeit</p>
        </div>
        <span className="panel__metric">Top Pipeline: {formatMillion(deals.reduce((sum, item) => sum + item.value, 0))}</span>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Unternehmen</th>
              <th>Stage</th>
              <th>Owner</th>
              <th>Probability</th>
              <th>Nächster Schritt</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr key={deal.id}>
                <td>
                  <strong>{deal.company}</strong>
                  <span className="table-sub">{formatMillion(deal.value)}</span>
                </td>
                <td>{deal.stage}</td>
                <td>{deal.owner}</td>
                <td>
                  <div className="probability-bar" aria-label={`Abschlusswahrscheinlichkeit ${deal.probability}%`}>
                    <span style={{ width: `${deal.probability}%` }} />
                    <span>{deal.probability}%</span>
                  </div>
                </td>
                <td>{deal.nextStep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
