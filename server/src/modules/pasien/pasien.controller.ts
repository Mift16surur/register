import { Request, Response } from 'express';
import * as pasienService from './pasien.service';
import { pasienCreateSchema, pasienUpdateSchema } from './pasien.validation';
import { PasienCreateDTO, PasienUpdateDTO } from './pasien.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pasienService.getAllPasien(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pasien data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pasienService.getPasienById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pasien data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pasienCreateSchema.parse(req.body);
    const data = await pasienService.createPasien(parsedData as unknown as PasienCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating pasien data', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pasienUpdateSchema.parse(req.body);
    const data = await pasienService.updatePasien(req.params.id as string, parsedData as unknown as PasienUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating pasien data', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pasienService.deletePasien(req.params.id as string);
    res.status(200).json({ message: 'Pasien data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting pasien data', error });
    }
  }
};
