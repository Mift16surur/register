import { RegisterIgd } from "@prisma/client";

export type RegisterIgdCreateDTO = Omit<RegisterIgd, 'id' | 'createdAt' | 'updatedAt' | 'deletedDate' | 'deletedUser'>;
export type RegisterIgdUpdateDTO = Partial<RegisterIgdCreateDTO>;

export interface RegisterIgdQueryRequest {
  page?: string;
  limit?: string;
  search?: string;
  [key: string]: any;
}

export interface RegisterIgdWithReferral extends RegisterIgd {
  isReferral: boolean;
  referralFrom: string | null;
}

export interface RegisterIgdResponse {
  status?: number;
  message?: string;
  data: RegisterIgdWithReferral[];
  total: number;
  page: number;
  limit: number;
}

