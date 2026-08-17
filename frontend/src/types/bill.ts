export interface BillDto {
  id: string;
  title: string;
  amount: number;
  dueDate: string; // ISO date string
  isPaid: boolean;
  categoryId: string;
  categoryName: string;
}

export interface CreateBillDto {
  title: string;
  amount: number;
  dueDate: string; // ISO date string
  categoryId: string;
}

export interface UpdateBillDto {
  title: string;
  amount: number;
  dueDate: string; // ISO date string
  categoryId: string;
  isPaid: boolean;
}