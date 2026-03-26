import { Router } from 'express';
import * as ibsController from './ibs.controller';

const router = Router();

router.get('/', ibsController.getAll);
router.get('/:id', ibsController.getById);
router.post('/', ibsController.create);
router.patch('/:id', ibsController.update);
router.patch('/:id/status', ibsController.updateStatus);
router.delete('/:id', ibsController.remove);

export default router;
