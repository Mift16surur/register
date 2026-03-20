import { Router } from 'express';
import * as pekerjaanController from './pekerjaan.controller';

const router = Router();

router.get('/', pekerjaanController.getAll);
router.get('/:idPegawai', pekerjaanController.getByIdPegawai);
router.post('/', pekerjaanController.create);
router.put('/:id', pekerjaanController.update);
router.delete('/:id', pekerjaanController.remove);

export default router;
