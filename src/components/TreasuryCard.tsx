import type { TreasurySummary } from '../services/dashboardApi'

interface TreasuryCardProps {
  treasury: TreasurySummary
}

export const TreasuryCard = ({ treasury }: TreasuryCardProps) => {
  return (
    <div className="panel treasury-panel">
      <div className="panel__header">
        <div>
          <h2>Treasury & Runway</h2>
          <p>Cash-Position und strategische Allokationen</p>
        </div>
      </div>
      <div className="treasury-grid">
        <div className="treasury-highlight">
          <h3>Cash on Hand</h3>
          <p>{treasury.cashOnHand}</p>
          <span>Runway: {treasury.runway}</span>
          <span>Burn: {treasury.burn}</span>
        </div>
        <ul>
          {treasury.investments.map((item) => (
            <li key={item.label}>
              <div>
                <h4>{item.label}</h4>
                <p>{item.amount}</p>
              </div>
              <span className={item.change >= 0 ? 'positive' : 'negative'}>
                {item.change >= 0 ? '+' : ''}
                {item.change.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
