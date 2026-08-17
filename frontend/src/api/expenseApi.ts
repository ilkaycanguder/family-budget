import { ExpenseDto, CreateExpenseDto } from '../types/expense';
import { httpClient } from './httpClient';

export const getExpenses = async (): Promise<ExpenseDto[]> => {
  return httpClient.get<ExpenseDto[]>('/api/Expenses');
};

export const createExpense = async (expenseData: CreateExpenseDto): Promise<ExpenseDto> => {
  return httpClient.post<ExpenseDto>('/api/Expenses', expenseData);
};

export const deleteExpense = async (id: string): Promise<void> => {
  return httpClient.delete<void>(`/api/Expenses/${id}`);
};