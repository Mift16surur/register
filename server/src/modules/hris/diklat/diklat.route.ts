import { Router } from 'express';
import * as diklatController from './diklat.controller';

const router = Router();

router.get('/', diklatController.getAll);
router.get('/:idPegawai', diklatController.getByIdPegawai);
router.post('/', diklatController.create);
router.put('/:id', diklatController.update);
router.delete('/:id', diklatController.remove);

export default router;
