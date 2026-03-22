import { Pasien } from "@prisma/client";

export type PasienCreateDTO = Omit<Pasien, 'id' | 'createdAt' | 'updatedAt' | 'deletedDate' | 'deletedUser'>;
export type PasienUpdateDTO = Partial<PasienCreateDTO>;

export interface PasienQueryRequest {
  page?: string;
  limit?: string;
  search?: string;
  [key: string]: any;
}

export interface PasienResponse {
  status?: number;
  message?: string;
  data: Pasien[];
  total: number;
  page: number;
  limit: number;
}
