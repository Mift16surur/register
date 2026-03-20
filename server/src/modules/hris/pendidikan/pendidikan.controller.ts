import { Request, Response } from 'express';
import * as pendidikanService from './pendidikan.service';
import { pendidikanCreateSchema, pendidikanUpdateSchema } from './pendidikan.validation';
import { PendidikanCreateDTO, PendidikanUpdateDTO } from './pendidikan.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pendidikanService.getAllPendidikan(req.query);
    res.status(200).json({
      success: true,
      data: result.data,
      meta: result.meta
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getByIdPegawai = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pendidikanService.getByIdPegawai(req.params.idPegawai as string);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pendidikanCreateSchema.parse(req.body);
    const result = await pendidikanService.createPendidikan(parsedData as PendidikanCreateDTO);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Pendidikan created successfully'
    });
  } catch (error: any) {
    if (error.errors) {
       res.status(400).json({ success: false, message: 'Validation error', errors: error.errors });
    } else {
       res.status(400).json({ success: false, message: error.message });
    }
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = pendidikanUpdateSchema.parse(req.body);
    const result = await pendidikanService.updatePendidikan(req.params.id as string, parsedData as PendidikanUpdateDTO);
    res.status(200).json({
      success: true,
      data: result,
      message: 'Pendidikan updated successfully'
    });
  } catch (error: any) {
    if (error.message === 'Data not found') {
       res.status(404).json({ success: false, message: error.message });
    } else if (error.errors) {
       res.status(400).json({ success: false, message: 'Validation error', errors: error.errors });
    } else {
       res.status(400).json({ success: false, message: error.message });
    }
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    await pendidikanService.deletePendidikan(req.params.id as string);
    res.status(200).json({
      success: true,
      message: 'Pendidikan deleted successfully'
    });
  } catch (error: any) {
    const statusCode = error.message === 'Data not found' ? 404 : 400;
    res.status(statusCode).json({ success: false, message: error.message });
  }
};
