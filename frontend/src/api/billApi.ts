import { BillDto, CreateBillDto } from '../types/bill';
import { httpClient } from './httpClient';

export const getBills = async (): Promise<BillDto[]> => {
  return httpClient.get<BillDto[]>('/api/Bills');
};

export const createBill = async (billData: CreateBillDto): Promise<BillDto> => {
  return httpClient.post<BillDto>('/api/Bills', billData);
};

export const markBillAsPaid = async (id: string): Promise<void> => {
  return httpClient.put<void>(`/api/Bills/${id}/pay`, undefined);
};

export const deleteBill = async (id: string): Promise<void> => {
  return httpClient.delete<void>(`/api/Bills/${id}`);
};