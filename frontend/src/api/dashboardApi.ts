import { DashboardDto } from '../types/dashboard';
import { httpClient } from './httpClient';

export const getDashboard = async (month: number, year: number): Promise<DashboardDto> => {
  return httpClient.get<DashboardDto>(`/api/Dashboard?month=${month}&year=${year}`);
};