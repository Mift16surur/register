import * as masterRepository from './master.repository';
import { MasterEntity, MasterCreateDTO, MasterUpdateDTO } from './master.interface';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const getMasterData = async (modelName: string, query: PaginationQuery): Promise<PaginatedResult<MasterEntity>> => {
  return await masterRepository.findMany(modelName, query);
};

export const getMasterDataById = async (modelName: string, id: string): Promise<MasterEntity | null> => {
  return await masterRepository.findById(modelName, id);
};

export const createMasterData = async (modelName: string, payload: MasterCreateDTO): Promise<MasterEntity> => {
  return await masterRepository.create(modelName, payload);
};

export const updateMasterData = async (modelName: string, id: string, payload: MasterUpdateDTO): Promise<MasterEntity> => {
  const existing = await masterRepository.findById(modelName, id);
  if (!existing) throw new Error('Data not found');
  
  return await masterRepository.update(modelName, id, payload);
};

export const deleteMasterData = async (modelName: string, id: string): Promise<MasterEntity> => {
  const existing = await masterRepository.findById(modelName, id);
  if (!existing) throw new Error('Data not found');

  return await masterRepository.remove(modelName, id);
};
