import { Request, Response } from 'express';
import * as ibsService from './ibs.service';
import { ibsCreateSchema, ibsUpdateSchema, ibsUpdateStatusSchema } from './ibs.validation';
import { RegisterIbsCreateDTO, RegisterIbsUpdateDTO } from './ibs.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await ibsService.getAllIbs(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving IBS data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await ibsService.getIbsById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving IBS data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = ibsCreateSchema.parse(req.body);
    const data = await ibsService.createIbs(parsedData as RegisterIbsCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating IBS data', error: error.message || error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = ibsUpdateSchema.parse(req.body);
    const data = await ibsService.updateIbs(req.params.id as string, parsedData as RegisterIbsUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating IBS data', error: error.message || error });
    }
  }
};

export const updateStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = ibsUpdateStatusSchema.parse(req.body);
    const data = await ibsService.updateIbsStatus(req.params.id as string, parsedData.statusOp);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating IBS status', error: error.message || error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await ibsService.deleteIbs(req.params.id as string);
    res.status(200).json({ message: 'IBS registration data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting IBS data', error: error.message || error });
    }
  }
};
