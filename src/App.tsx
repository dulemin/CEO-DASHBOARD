import './App.css'
import { DepartmentHealth } from './components/DepartmentHealth'
import { Header } from './components/Header'
import { Initiatives } from './components/Initiatives'
import { IntegrationPanel } from './components/IntegrationPanel'
import { MetricCard } from './components/MetricCard'
import { OperationsList } from './components/OperationsList'
import { PipelineTable } from './components/PipelineTable'
import { RevenueChart } from './components/RevenueChart'
import { Sidebar } from './components/Sidebar'
import { TreasuryCard } from './components/TreasuryCard'
import { UpdateFeed } from './components/UpdateFeed'
import { useDashboardData } from './hooks/useDashboardData'

function App() {
  const { data, loading, error, refresh, runIntegration } = useDashboardData()

  return (
    <div className="app-shell" aria-busy={loading}>
      <Sidebar />
      <main className="app-main">
        <Header onRefresh={refresh} loading={loading} asOf={data?.asOf} />
        {error && <div className="error-banner">{error}</div>}
        <div className="dashboard-area">
          {loading && data && <div className="refresh-indicator">Live-Daten werden aktualisiert…</div>}
          {!data && loading ? (
            <div className="loading-state">Dashboard wird geladen…</div>
          ) : (
            <>
              <section className="summary-grid">
                {data?.summary.map((metric) => (
                  <MetricCard key={metric.id} metric={metric} />
                ))}
              </section>
              <section className="primary-grid">
                {data && <RevenueChart data={data.revenue} />}
                {data && <PipelineTable deals={data.pipeline} />}
              </section>
              <section className="secondary-grid">
                {data && <Initiatives items={data.initiatives} />}
                {data && <DepartmentHealth departments={data.departments} />}
                {data && <TreasuryCard treasury={data.treasury} />}
              </section>
              <section className="tertiary-grid">
                {data && <OperationsList tasks={data.operations} />}
                {data && <UpdateFeed updates={data.updates} />}
                {data && <IntegrationPanel integrations={data.integrations} onRunIntegration={runIntegration} />}
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
