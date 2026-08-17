export interface SpendingTrendDto {
  categoryId: string;
  categoryName: string;
  month1Amount: number;
  month2Amount: number;
  month3Amount: number;
  percentageChange: number;
  isIncreasing: boolean;
}

export interface FinancialWarningDto {
  id: string;
  type: string;
  message: string;
  relatedEntityId: string;
  relatedEntityName: string;
}

export interface DashboardDto {
  totalIncome: number;
  totalExpense: number;
  remainingBalance: number;
  month: number;
  year: number;
  trends: SpendingTrendDto[];
  warnings: FinancialWarningDto[];
}