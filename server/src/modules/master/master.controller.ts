import { Request, Response } from 'express';
import * as masterService from './master.service';
import { masterCreateSchema, masterUpdateSchema } from './master.validation';

const validMasters: string[] = [
  'masterTempatLahir', 'masterAgama', 'masterJabatan', 'masterUnit',
  'masterPendidikan', 'masterHubungan', 'masterPenyakit', 'masterParameterMCU',
  'masterProvinsi', 'masterKota', 'masterJenisAlamat',
  'masterVaksin', 'masterSertifikasi', 'masterJenisSurat', 'masterJaminan', 'masterSpesialis'
];

const validateModel = (req: Request, res: Response): string | null => {
  const modelName = req.params.modelName as string;
  if (!validMasters.includes(modelName)) {
    res.status(400).json({ message: `Model master ${modelName} tidak valid.` });
    return null;
  }
  return modelName;
};

export const getAll = async (req: Request, res: Response): Promise<void> => {
  const modelName = validateModel(req, res);
  if (!modelName) return;
  try {
    const data = await masterService.getMasterData(modelName, req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving master data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  const modelName = validateModel(req, res);
  if (!modelName) return;
  try {
    const data = await masterService.getMasterDataById(modelName, req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving master data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  const modelName = validateModel(req, res);
  if (!modelName) return;
  try {
    // Parsing with Zod
    const parsedData = masterCreateSchema.parse(req.body);
    const data = await masterService.createMasterData(modelName, parsedData);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating master data', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  const modelName = validateModel(req, res);
  if (!modelName) return;
  try {
    // Parsing with Zod
    const parsedData = masterUpdateSchema.parse(req.body);
    const data = await masterService.updateMasterData(modelName, req.params.id as string, parsedData);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating master data', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  const modelName = validateModel(req, res);
  if (!modelName) return;
  try {
    const data = await masterService.deleteMasterData(modelName, req.params.id as string);
    res.status(200).json({ message: 'Deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting master data', error });
    }
  }
};
