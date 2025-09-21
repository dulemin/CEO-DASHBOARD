import type { SummaryMetric } from '../services/dashboardApi'

interface MetricCardProps {
  metric: SummaryMetric
}

const formatChange = (value: number) => {
  const rounded = Math.abs(value).toFixed(1)
  return `${rounded}%`
}

export const MetricCard = ({ metric }: MetricCardProps) => {
  return (
    <article className="metric-card" aria-label={metric.title}>
      <header>
        <p className="metric-card__title">{metric.title}</p>
        <span className={`metric-card__chip metric-card__chip--${metric.direction}`}>
          {metric.direction === 'up' ? '▲' : '▼'} {formatChange(metric.change)}
        </span>
      </header>
      <p className="metric-card__value">{metric.value}</p>
      <p className="metric-card__description">{metric.description}</p>
    </article>
  )
}
