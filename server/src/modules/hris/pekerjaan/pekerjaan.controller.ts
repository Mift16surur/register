import { Request, Response } from 'express';
import * as pekerjaanService from './pekerjaan.service';
import { pekerjaanCreateSchema, pekerjaanUpdateSchema } from './pekerjaan.validation';
import { PekerjaanCreateDTO, PekerjaanUpdateDTO } from './pekerjaan.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pekerjaanService.getAllPekerjaan(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pekerjaan data', error });
  }
};

export const getByIdPegawai = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pekerjaanService.getByIdPegawai(req.params.idPegawai as string);
    if (!data || data.length === 0) {
       res.status(404).json({ message: 'Data not found', data: [] });
    } else {
       res.status(200).json(data);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pekerjaan data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pekerjaanCreateSchema.parse(req.body);
    const data = await pekerjaanService.createPekerjaan(parsedData as PekerjaanCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating pekerjaan', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pekerjaanUpdateSchema.parse(req.body);
    const data = await pekerjaanService.updatePekerjaan(req.params.id as string, parsedData as PekerjaanUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating pekerjaan', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pekerjaanService.deletePekerjaan(req.params.id as string);
    res.status(200).json({ message: 'Pekerjaan deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting pekerjaan', error });
    }
  }
};
