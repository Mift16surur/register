import { masterPerujuk } from "@prisma/client";

export type PerujukCreateDTO = Omit<masterPerujuk, 'id' | 'createdAt' | 'updatedAt' | 'deletedDate' | 'deletedUser'>;
export type PerujukUpdateDTO = Partial<PerujukCreateDTO>;

export interface PerujukQueryRequest {
  page?: string;
  limit?: string;
  search?: string;
  [key: string]: any;
}

export interface PerujukResponse {
  status?: number;
  message?: string;
  data: masterPerujuk[];
  total: number;
  page: number;
  limit: number;
}
