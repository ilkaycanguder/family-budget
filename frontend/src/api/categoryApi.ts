import { CategoryDto, CreateCategoryDto } from '../types/category';
import { httpClient } from './httpClient';

export const getCategories = async (): Promise<CategoryDto[]> => {
  return httpClient.get<CategoryDto[]>('/api/Categories');
};

export const createCategory = async (categoryData: CreateCategoryDto): Promise<CategoryDto> => {
  return httpClient.post<CategoryDto>('/api/Categories', categoryData);
};

export const deleteCategory = async (id: string): Promise<void> => {
  return httpClient.delete<void>(`/api/Categories/${id}`);
};