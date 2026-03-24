import { Request, Response } from 'express';
import * as dokterService from './dokter.service';
import { dokterCreateSchema, dokterUpdateSchema } from './dokter.validation';
import { DokterCreateDTO, DokterUpdateDTO } from './dokter.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await dokterService.getAllDokter(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving dokter data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await dokterService.getDokterById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving dokter data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = dokterCreateSchema.parse(req.body);
    const data = await dokterService.createDokter(parsedData as DokterCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating dokter data', error: error.message || error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = dokterUpdateSchema.parse(req.body);
    const data = await dokterService.updateDokter(req.params.id as string, parsedData as DokterUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating dokter data', error: error.message || error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await dokterService.deleteDokter(req.params.id as string);
    res.status(200).json({ message: 'Dokter data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting dokter data', error: error.message || error });
    }
  }
};
