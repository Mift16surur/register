import { Request, Response } from 'express';
import * as rujukanService from './rujukan.service';
import { rujukanCreateSchema, rujukanUpdateSchema } from './rujukan.validation';
import { RujukanCreateDTO, RujukanUpdateDTO } from './rujukan.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await rujukanService.getAllRujukan(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving rujukan data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await rujukanService.getRujukanById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving rujukan data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = rujukanCreateSchema.parse(req.body);
    const data = await rujukanService.createRujukan(parsedData as RujukanCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating rujukan data', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = rujukanUpdateSchema.parse(req.body);
    const data = await rujukanService.updateRujukan(req.params.id as string, parsedData as RujukanUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating rujukan data', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await rujukanService.deleteRujukan(req.params.id as string);
    res.status(200).json({ message: 'Rujukan data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting rujukan data', error });
    }
  }
};
