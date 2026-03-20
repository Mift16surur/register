import { Router } from 'express';
import * as ctrl from './sdmk.controller';

const router = Router();

// KategoriSdmk
router.get('/kategori', ctrl.getAllKategori);
router.get('/kategori/:id', ctrl.getKategoriById);
router.post('/kategori', ctrl.createKategori);
router.put('/kategori/:id', ctrl.updateKategori);
router.delete('/kategori/:id', ctrl.deleteKategori);

// RumpunSdmk
router.get('/rumpun', ctrl.getAllRumpun);
router.get('/rumpun/by-kategori/:kategoriSdmkId', ctrl.getRumpunByKategori);
router.get('/rumpun/:id', ctrl.getRumpunById);
router.post('/rumpun', ctrl.createRumpun);
router.put('/rumpun/:id', ctrl.updateRumpun);
router.delete('/rumpun/:id', ctrl.deleteRumpun);

// SubRumpunSdmk
router.get('/sub-rumpun', ctrl.getAllSubRumpun);
router.get('/sub-rumpun/by-rumpun/:rumpunSdmkId', ctrl.getSubRumpunByRumpun);
router.get('/sub-rumpun/:id', ctrl.getSubRumpunById);
router.post('/sub-rumpun', ctrl.createSubRumpun);
router.put('/sub-rumpun/:id', ctrl.updateSubRumpun);
router.delete('/sub-rumpun/:id', ctrl.deleteSubRumpun);

// JenisSdmk
router.get('/jenis', ctrl.getAllJenis);
router.get('/jenis/by-sub-rumpun/:subRumpunSdmkId', ctrl.getJenisBySubRumpun);
router.get('/jenis/:id', ctrl.getJenisById);
router.post('/jenis', ctrl.createJenis);
router.put('/jenis/:id', ctrl.updateJenis);
router.delete('/jenis/:id', ctrl.deleteJenis);

export default router;
