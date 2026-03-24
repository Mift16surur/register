import { Request, Response } from 'express';
import * as igdService from './igd.service';
import { registerIgdCreateSchema, registerIgdUpdateSchema } from './igd.validation';
import { RegisterIgdCreateDTO, RegisterIgdUpdateDTO } from './igd.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await igdService.getAllIgd(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving IGD data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await igdService.getIgdById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving IGD data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = registerIgdCreateSchema.parse(req.body);
    const data = await igdService.createIgd(parsedData as RegisterIgdCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating IGD data', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = registerIgdUpdateSchema.parse(req.body);
    const data = await igdService.updateIgd(req.params.id as string, parsedData as RegisterIgdUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating IGD data', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await igdService.deleteIgd(req.params.id as string);
    res.status(200).json({ message: 'IGD data deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting IGD data', error });
    }
  }
};

export const importExcel = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }
    const result = await igdService.importFromExcel(req.file.buffer);
    res.status(200).json({ 
      message: (result as any).message || 'Excel data imported successfully', 
      result 
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error importing Excel data', error: error.message || error });
  }
};
export const checkReferral = async (req: Request, res: Response): Promise<void> => {
  try {
    const idKunjungan = req.params.idKunjungan as string;
    if (!idKunjungan) {
       res.status(400).json({ message: 'idKunjungan is required' });
       return;
    }
    const result = await igdService.checkReferralStatus(idKunjungan);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ message: 'Error checking referral status', error: error.message || error });
  }
};
