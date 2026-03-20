import { Request, Response } from 'express';
import * as diklatService from './diklat.service';
import { diklatCreateSchema, diklatUpdateSchema } from './diklat.validation';
import { DiklatCreateDTO, DiklatUpdateDTO } from './diklat.interface';

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await diklatService.getAllDiklat(req.query);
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
    const result = await diklatService.getByIdPegawai(req.params.idPegawai as string);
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
    const parsedData = diklatCreateSchema.parse(req.body);
    const result = await diklatService.createDiklat(parsedData as DiklatCreateDTO);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Diklat created successfully'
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
    const parsedData = diklatUpdateSchema.parse(req.body);
    const result = await diklatService.updateDiklat(req.params.id as string, parsedData as DiklatUpdateDTO);
    res.status(200).json({
      success: true,
      data: result,
      message: 'Diklat updated successfully'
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
    await diklatService.deleteDiklat(req.params.id as string);
    res.status(200).json({
      success: true,
      message: 'Diklat deleted successfully'
    });
  } catch (error: any) {
    const statusCode = error.message === 'Data not found' ? 404 : 400;
    res.status(statusCode).json({ success: false, message: error.message });
  }
};
