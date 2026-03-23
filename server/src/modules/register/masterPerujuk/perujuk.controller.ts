import { Request, Response } from 'express';
import * as perujukService from './perujuk.service';
import { perujukCreateSchema, perujukUpdateSchema } from './perujuk.validation';
import { PerujukCreateDTO, PerujukUpdateDTO } from './perujuk.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await perujukService.getAllPerujuk(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving perujuk data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await perujukService.getPerujukById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving perujuk data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = perujukCreateSchema.parse(req.body);
    const data = await perujukService.createPerujuk(parsedData as PerujukCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating perujuk data', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = perujukUpdateSchema.parse(req.body);
    const data = await perujukService.updatePerujuk(req.params.id as string, parsedData as PerujukUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating perujuk data', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await perujukService.deletePerujuk(req.params.id as string);
    res.status(200).json({ message: 'Perujuk data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting perujuk data', error });
    }
  }
};
