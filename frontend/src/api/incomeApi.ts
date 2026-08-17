import { IncomeDto, CreateIncomeDto } from '../types/income';
import { httpClient } from './httpClient';

export const getIncomes = async (): Promise<IncomeDto[]> => {
  return httpClient.get<IncomeDto[]>('/api/Incomes');
};

export const createIncome = async (incomeData: CreateIncomeDto): Promise<IncomeDto> => {
  return httpClient.post<IncomeDto>('/api/Incomes', incomeData);
};

export const deleteIncome = async (id: string): Promise<void> => {
  return httpClient.delete<void>(`/api/Incomes/${id}`);
};