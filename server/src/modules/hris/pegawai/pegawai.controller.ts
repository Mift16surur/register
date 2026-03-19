import { Request, Response } from 'express';
import * as pegawaiService from './pegawai.service';
import { pegawaiCreateSchema, pegawaiUpdateSchema } from './pegawai.validation';
import { PegawaiCreateDTO, PegawaiUpdateDTO } from './pegawai.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pegawaiService.getAllPegawai(req.query);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pegawai data', error });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pegawaiService.getPegawaiById(req.params.id as string);
    if (!data) res.status(404).json({ message: 'Data not found' });
    else res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving pegawai data', error });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pegawaiCreateSchema.parse(req.body);
    const data = await pegawaiService.createPegawai(parsedData as PegawaiCreateDTO);
    res.status(201).json(data);
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error creating pegawai', error });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pegawaiUpdateSchema.parse(req.body);
    const data = await pegawaiService.updatePegawai(req.params.id as string, parsedData as PegawaiUpdateDTO);
    res.status(200).json(data);
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else if (error.errors) {
       res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
       res.status(500).json({ message: 'Error updating pegawai', error });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await pegawaiService.deletePegawai(req.params.id as string);
    res.status(200).json({ message: 'Pegawai deleted successfully', data });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ message: error.message });
    } else {
       res.status(500).json({ message: 'Error deleting pegawai', error });
    }
  }
};
