export interface ExpenseDto {
  id: string;
  amount: number;
  description: string;
  date: string; // ISO date string
  categoryId: string;
  categoryName: string;
}

export interface CreateExpenseDto {
  amount: number;
  description: string;
  date: string; // ISO date string
  categoryId: string;
}