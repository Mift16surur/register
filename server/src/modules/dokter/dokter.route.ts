import { Router } from 'express';
import * as dokterController from './dokter.controller';

const router = Router();

router.get('/', dokterController.getAll);
router.get('/:id', dokterController.getById);
router.post('/', dokterController.create);
router.patch('/:id', dokterController.update);
router.delete('/:id', dokterController.remove);

export default router;
