import { Router } from 'express';
import * as pasienController from './pasien.controller';

const router = Router();

router.get('/', pasienController.getAll);
router.get('/:id', pasienController.getById);
router.post('/', pasienController.create);
router.put('/:id', pasienController.update);
router.delete('/:id', pasienController.remove);

export default router;
