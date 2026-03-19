import { Router } from 'express';
import * as pegawaiController from './pegawai.controller';

const router = Router();

router.get('/', pegawaiController.getAll);
router.get('/:id', pegawaiController.getById);
router.post('/', pegawaiController.create);
router.put('/:id', pegawaiController.update);
router.delete('/:id', pegawaiController.remove);

export default router;
