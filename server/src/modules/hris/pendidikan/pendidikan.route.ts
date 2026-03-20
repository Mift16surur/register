import { Router } from 'express';
import * as pendidikanController from './pendidikan.controller';

const router = Router();

router.get('/', pendidikanController.getAll);
router.get('/:idPegawai', pendidikanController.getByIdPegawai);
router.post('/', pendidikanController.create);
router.put('/:id', pendidikanController.update);
router.delete('/:id', pendidikanController.remove);

export default router;
