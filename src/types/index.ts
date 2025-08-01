export interface Company {
  id: string;
  name: string;
  industry: string;
  revenue: number;
  expenses: number;
  assets: number;
  liabilities: number;
}

export interface FinancialStatement {
  id: string;
  companyId: string;
  type: 'income' | 'balance' | 'cashflow';
  year: number;
  data: Record<string, number>;
}

export interface Benchmark {
  id: string;
  companyId: string;
  metric: string;
  industryAverage: number;
  companyValue: number;
}

export interface StrategyRecommendation {
  id: string;
  companyId: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  timeline: string;
  details?: string;
}

export interface ImplementationTask {
  id: string;
  strategyRecommendationId: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  dueDate: string;
}

export interface FinancialUploadData {
  companyName: string;
  industry: string;
  revenue: string;
  expenses: string;
  assets: string;
  liabilities: string;
}