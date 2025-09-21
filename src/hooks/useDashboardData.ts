import { useCallback, useEffect, useState } from 'react'
import { fetchDashboardSnapshot, triggerIntegrationSync } from '../services/dashboardApi'
import type { DashboardSnapshot } from '../services/dashboardApi'

interface UseDashboardData {
  data: DashboardSnapshot | null
  loading: boolean
  error: string | null
  refresh: () => void
  runIntegration: (integrationId: string) => Promise<string | null>
}

export const useDashboardData = (): UseDashboardData => {
  const [data, setData] = useState<DashboardSnapshot | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const snapshot = await fetchDashboardSnapshot()
      setData(snapshot)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unbekannter Fehler')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const refresh = useCallback(() => {
    void load()
  }, [load])

  const runIntegration = useCallback(async (integrationId: string) => {
    try {
      const response = await triggerIntegrationSync(integrationId)
      return response.message
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unbekannter Fehler')
      return null
    }
  }, [])

  return { data, loading, error, refresh, runIntegration }
}
