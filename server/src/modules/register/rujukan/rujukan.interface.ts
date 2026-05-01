import { Rujukan } from "@prisma/client";

export type RujukanCreateDTO = Omit<Rujukan, 'id' | 'createdAt' | 'updatedAt' | 'deletedDate' | 'deletedUser'>;
export type RujukanUpdateDTO = Partial<RujukanCreateDTO>;

export interface RujukanQueryRequest {
  page?: string;
  limit?: string;
  search?: string;
  status?: string;
  idKunjungan?: string;
  [key: string]: any;
}

export interface RujukanResponse {
  status?: number;
  message?: string;
  data: Rujukan[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
