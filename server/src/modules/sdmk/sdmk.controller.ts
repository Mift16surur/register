import { Request, Response } from 'express';
import * as service from './sdmk.service';
import {
  kategoriSdmkCreateSchema, kategoriSdmkUpdateSchema,
  rumpunSdmkCreateSchema, rumpunSdmkUpdateSchema,
  subRumpunSdmkCreateSchema, subRumpunSdmkUpdateSchema,
  jenisSdmkCreateSchema, jenisSdmkUpdateSchema,
} from './sdmk.validation';

const handle = async (res: Response, fn: () => Promise<any>, status = 200) => {
  try {
    const data = await fn();
    res.status(status).json({ success: true, data });
  } catch (err: any) {
    if (err.message === 'Data not found') return res.status(404).json({ message: err.message });
    if (err.errors) return res.status(400).json({ message: 'Validation error', errors: err.errors });
    res.status(500).json({ message: 'Internal server error', error: err });
  }
};

const p = (req: Request, key: string) => req.params[key] as string;

// ──── KategoriSdmk ────
export const getAllKategori = (req: Request, res: Response) =>
  handle(res, () => service.getAllKategori(req.query));

export const getKategoriById = (req: Request, res: Response) =>
  handle(res, () => service.getKategoriById(p(req, 'id')));

export const createKategori = (req: Request, res: Response) => {
  const dto = kategoriSdmkCreateSchema.parse(req.body);
  return handle(res, () => service.createKategori(dto), 201);
};

export const updateKategori = (req: Request, res: Response) => {
  const dto = kategoriSdmkUpdateSchema.parse(req.body);
  return handle(res, () => service.updateKategori(p(req, 'id'), dto));
};

export const deleteKategori = (req: Request, res: Response) =>
  handle(res, () => service.deleteKategori(p(req, 'id')));

// ──── RumpunSdmk ────
export const getAllRumpun = (req: Request, res: Response) =>
  handle(res, () => service.getAllRumpun(req.query));

export const getRumpunByKategori = (req: Request, res: Response) =>
  handle(res, () => service.getRumpunByKategori(p(req, 'kategoriSdmkId')));

export const getRumpunById = (req: Request, res: Response) =>
  handle(res, () => service.getRumpunById(p(req, 'id')));

export const createRumpun = (req: Request, res: Response) => {
  const dto = rumpunSdmkCreateSchema.parse(req.body);
  return handle(res, () => service.createRumpun(dto), 201);
};

export const updateRumpun = (req: Request, res: Response) => {
  const dto = rumpunSdmkUpdateSchema.parse(req.body);
  return handle(res, () => service.updateRumpun(p(req, 'id'), dto));
};

export const deleteRumpun = (req: Request, res: Response) =>
  handle(res, () => service.deleteRumpun(p(req, 'id')));

// ──── SubRumpunSdmk ────
export const getAllSubRumpun = (req: Request, res: Response) =>
  handle(res, () => service.getAllSubRumpun(req.query));

export const getSubRumpunByRumpun = (req: Request, res: Response) =>
  handle(res, () => service.getSubRumpunByRumpun(p(req, 'rumpunSdmkId')));

export const getSubRumpunById = (req: Request, res: Response) =>
  handle(res, () => service.getSubRumpunById(p(req, 'id')));

export const createSubRumpun = (req: Request, res: Response) => {
  const dto = subRumpunSdmkCreateSchema.parse(req.body);
  return handle(res, () => service.createSubRumpun(dto), 201);
};

export const updateSubRumpun = (req: Request, res: Response) => {
  const dto = subRumpunSdmkUpdateSchema.parse(req.body);
  return handle(res, () => service.updateSubRumpun(p(req, 'id'), dto));
};

export const deleteSubRumpun = (req: Request, res: Response) =>
  handle(res, () => service.deleteSubRumpun(p(req, 'id')));

// ──── JenisSdmk ────
export const getAllJenis = (req: Request, res: Response) =>
  handle(res, () => service.getAllJenis(req.query));

export const getJenisBySubRumpun = (req: Request, res: Response) =>
  handle(res, () => service.getJenisBySubRumpun(p(req, 'subRumpunSdmkId')));

export const getJenisById = (req: Request, res: Response) =>
  handle(res, () => service.getJenisById(p(req, 'id')));

export const createJenis = (req: Request, res: Response) => {
  const dto = jenisSdmkCreateSchema.parse(req.body);
  return handle(res, () => service.createJenis(dto), 201);
};

export const updateJenis = (req: Request, res: Response) => {
  const dto = jenisSdmkUpdateSchema.parse(req.body);
  return handle(res, () => service.updateJenis(p(req, 'id'), dto));
};

export const deleteJenis = (req: Request, res: Response) =>
  handle(res, () => service.deleteJenis(p(req, 'id')));
