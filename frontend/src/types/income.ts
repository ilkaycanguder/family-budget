export interface IncomeDto {
  id: string;
  amount: number;
  description: string;
  date: string; // ISO date string
  categoryId: string;
  categoryName: string;
}

export interface CreateIncomeDto {
  amount: number;
  description: string;
  date: string; // ISO date string
  categoryId: string;
}