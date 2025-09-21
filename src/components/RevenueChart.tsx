import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { RevenuePoint } from '../services/dashboardApi'

interface RevenueChartProps {
  data: RevenuePoint[]
}

const formatValue = (value: number) => `€${value.toFixed(1)}M`

export const RevenueChart = ({ data }: RevenueChartProps) => {
  return (
    <div className="panel revenue-panel">
      <div className="panel__header">
        <div>
          <h2>Wachstum & Profitabilität</h2>
          <p>Prognose gegen Ziel sowie operativer Gewinn</p>
        </div>
        <div className="panel__legend">
          <span className="legend-dot legend-dot--primary" /> Umsatz
          <span className="legend-dot legend-dot--secondary" /> Ziel
          <span className="legend-dot legend-dot--tertiary" /> Operatives Ergebnis
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="var(--color-border-soft)" />
          <XAxis dataKey="month" stroke="var(--color-text-muted)" />
          <YAxis stroke="var(--color-text-muted)" tickFormatter={formatValue} width={90} />
          <Tooltip
            contentStyle={{ background: 'var(--color-surface-elevated)', borderRadius: '12px', border: '1px solid var(--color-border)' }}
            formatter={(value: number, name) => [formatValue(value), name === 'operatingIncome' ? 'Operatives Ergebnis' : name === 'target' ? 'Ziel' : 'Umsatz']}
          />
          <Area type="monotone" dataKey="revenue" stroke="var(--color-accent)" fill="url(#colorRevenue)" strokeWidth={3} name="Umsatz" />
          <Line type="monotone" dataKey="target" stroke="var(--color-highlight)" strokeWidth={2.5} dot={false} name="Ziel" />
          <Line type="monotone" dataKey="operatingIncome" stroke="var(--color-text-strong)" strokeWidth={2} strokeDasharray="6 4" name="Operatives Ergebnis" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
