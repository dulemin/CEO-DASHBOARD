export type TrendDirection = 'up' | 'down'

export interface SummaryMetric {
  id: string
  title: string
  value: string
  change: number
  direction: TrendDirection
  description: string
}

export interface RevenuePoint {
  month: string
  revenue: number
  target: number
  operatingIncome: number
}

export interface PipelineDeal {
  id: string
  company: string
  value: number
  stage: string
  probability: number
  owner: string
  nextStep: string
}

export interface Initiative {
  id: string
  title: string
  owner: string
  progress: number
  status: 'on-track' | 'at-risk' | 'off-track'
  focus: string
}

export interface DepartmentPulse {
  id: string
  name: string
  leader: string
  health: number
  sentiment: 'positive' | 'neutral' | 'negative'
  focus: string
}

export interface OperationTask {
  id: string
  title: string
  owner: string
  status: 'on-track' | 'behind' | 'blocked'
  eta: string
  confidence: number
}

export interface Integration {
  id: string
  name: string
  description: string
  status: 'connected' | 'action-required' | 'coming-soon'
  lastSynced: string
  category: 'finance' | 'sales' | 'people' | 'product'
}

export interface ExecutiveUpdate {
  id: string
  type: 'finance' | 'operations' | 'people' | 'market'
  title: string
  body: string
  timestamp: string
  impact: 'positive' | 'neutral' | 'negative'
}

export interface TreasurySummary {
  cashOnHand: string
  runway: string
  burn: string
  investments: {
    label: string
    amount: string
    change: number
  }[]
}

export interface DashboardSnapshot {
  asOf: string
  summary: SummaryMetric[]
  revenue: RevenuePoint[]
  pipeline: PipelineDeal[]
  initiatives: Initiative[]
  departments: DepartmentPulse[]
  operations: OperationTask[]
  integrations: Integration[]
  updates: ExecutiveUpdate[]
  treasury: TreasurySummary
}

const snapshot: DashboardSnapshot = {
  asOf: '2024-06-18T09:30:00Z',
  summary: [
    {
      id: 'revenue',
      title: 'Quarterly Revenue',
      value: '€24.8M',
      change: 12.4,
      direction: 'up',
      description: 'vs. previous quarter'
    },
    {
      id: 'profit',
      title: 'Operating Margin',
      value: '18.9%',
      change: 2.1,
      direction: 'up',
      description: 'margin expansion trend'
    },
    {
      id: 'nps',
      title: 'Net Promoter Score',
      value: '64',
      change: 4.0,
      direction: 'up',
      description: 'customer advocacy'
    },
    {
      id: 'burn',
      title: 'Monthly Burn',
      value: '€1.6M',
      change: -6.2,
      direction: 'down',
      description: 'cost optimization impact'
    }
  ],
  revenue: [
    { month: 'Jan', revenue: 16.8, target: 15.4, operatingIncome: 3.2 },
    { month: 'Feb', revenue: 17.2, target: 15.9, operatingIncome: 3.6 },
    { month: 'Mar', revenue: 18.9, target: 16.4, operatingIncome: 3.8 },
    { month: 'Apr', revenue: 19.6, target: 17.2, operatingIncome: 4.2 },
    { month: 'May', revenue: 21.3, target: 18.4, operatingIncome: 4.5 },
    { month: 'Jun', revenue: 24.8, target: 19.2, operatingIncome: 4.9 }
  ],
  pipeline: [
    {
      id: 'p1',
      company: 'Helios Manufacturing',
      value: 4.2,
      stage: 'Contract Review',
      probability: 75,
      owner: 'Sales - Rivera',
      nextStep: 'Legal alignment meeting on Thursday'
    },
    {
      id: 'p2',
      company: 'Atlas Logistics',
      value: 2.6,
      stage: 'Executive Buy-In',
      probability: 62,
      owner: 'Sales - Chen',
      nextStep: 'Pilot KPI review with COO'
    },
    {
      id: 'p3',
      company: 'Nova Health',
      value: 3.1,
      stage: 'Solution Design',
      probability: 54,
      owner: 'Sales - Mensah',
      nextStep: 'Co-create roll-out roadmap'
    }
  ],
  initiatives: [
    {
      id: 'i1',
      title: 'EU Market Expansion',
      owner: 'Chief Growth Officer',
      progress: 72,
      status: 'on-track',
      focus: 'Finalizing partnerships in DACH & Nordics'
    },
    {
      id: 'i2',
      title: 'AI Operations Suite',
      owner: 'Chief Product Officer',
      progress: 58,
      status: 'at-risk',
      focus: 'Dependency on data migration readiness'
    },
    {
      id: 'i3',
      title: 'Sustainability Program',
      owner: 'COO',
      progress: 41,
      status: 'on-track',
      focus: 'Supplier audits completed in 3/5 regions'
    }
  ],
  departments: [
    {
      id: 'd1',
      name: 'Revenue Org',
      leader: 'Elena Rivera',
      health: 86,
      sentiment: 'positive',
      focus: 'Conversion rate now 31% across enterprise'
    },
    {
      id: 'd2',
      name: 'Product & R&D',
      leader: 'Jonas Müller',
      health: 74,
      sentiment: 'neutral',
      focus: 'Need dedicated data engineering capacity'
    },
    {
      id: 'd3',
      name: 'People & Culture',
      leader: 'Maya Singh',
      health: 92,
      sentiment: 'positive',
      focus: 'Leadership succession program launched'
    }
  ],
  operations: [
    {
      id: 'o1',
      title: 'North American fulfilment redesign',
      owner: 'Ops - Daniel Cho',
      status: 'on-track',
      eta: 'Go-live July 8',
      confidence: 82
    },
    {
      id: 'o2',
      title: 'Data residency compliance',
      owner: 'Legal - Sofia Li',
      status: 'behind',
      eta: 'Policy sign-off pending',
      confidence: 54
    },
    {
      id: 'o3',
      title: 'APAC cloud cost optimization',
      owner: 'FinOps - Priya Patel',
      status: 'on-track',
      eta: 'Savings update Friday',
      confidence: 76
    }
  ],
  integrations: [
    {
      id: 'int-1',
      name: 'Salesforce Revenue Cloud',
      description: 'Sync pipeline KPIs, forecasting accuracy & churn risk.',
      status: 'connected',
      lastSynced: '2024-06-18T07:45:00Z',
      category: 'sales'
    },
    {
      id: 'int-2',
      name: 'Workday People Analytics',
      description: 'Headcount, retention, leadership pipeline insights.',
      status: 'action-required',
      lastSynced: '2024-06-12T15:15:00Z',
      category: 'people'
    },
    {
      id: 'int-3',
      name: 'NetSuite ERP',
      description: 'Real-time P&L and cost center drill-down.',
      status: 'connected',
      lastSynced: '2024-06-18T08:05:00Z',
      category: 'finance'
    },
    {
      id: 'int-4',
      name: 'Amplitude Product Analytics',
      description: 'Product adoption & north-star metrics feed.',
      status: 'coming-soon',
      lastSynced: 'N/A',
      category: 'product'
    }
  ],
  updates: [
    {
      id: 'u1',
      type: 'finance',
      title: 'Forecast beat by €1.2M',
      body: 'Upside driven by enterprise renewals and FX tailwind.',
      timestamp: '2024-06-18T08:45:00Z',
      impact: 'positive'
    },
    {
      id: 'u2',
      type: 'operations',
      title: 'APAC distribution risk',
      body: 'Port delays in Singapore could hit July shipments by 6%.',
      timestamp: '2024-06-17T18:30:00Z',
      impact: 'negative'
    },
    {
      id: 'u3',
      type: 'market',
      title: 'Competitor launches AI assistant',
      body: 'Need GTM response for Q3 investor call.',
      timestamp: '2024-06-17T10:10:00Z',
      impact: 'neutral'
    }
  ],
  treasury: {
    cashOnHand: '€118M',
    runway: '23 months',
    burn: '€1.6M',
    investments: [
      { label: 'Growth initiatives', amount: '€42M', change: 8.5 },
      { label: 'M&A reserve', amount: '€26M', change: 1.2 },
      { label: 'R&D acceleration', amount: '€18M', change: 4.0 }
    ]
  }
}

const simulateNetwork = async <T,>(data: T, latency = 320): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, latency))
  return JSON.parse(JSON.stringify(data))
}

export const fetchDashboardSnapshot = () => simulateNetwork(snapshot)

export const triggerIntegrationSync = async (integrationId: string) => {
  const integration = snapshot.integrations.find((item) => item.id === integrationId)
  if (!integration) {
    throw new Error('Integration not found')
  }

  return simulateNetwork(
    {
      success: true,
      message:
        integration.status === 'connected'
          ? `${integration.name} sync queued`
          : `Setup wizard opened for ${integration.name}`
    },
    500
  )
}

export type DashboardApi = {
  fetchDashboardSnapshot: () => Promise<DashboardSnapshot>
  triggerIntegrationSync: (integrationId: string) => Promise<{ success: boolean; message: string }>
}
