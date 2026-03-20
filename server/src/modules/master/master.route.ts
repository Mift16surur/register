import { Router } from 'express';
import * as masterController from './master.controller';

const router = Router();

router.get('/:modelName', masterController.getAll);
router.get('/:modelName/:id', masterController.getById);
router.post('/:modelName', masterController.create);
router.put('/:modelName/:id', masterController.update);
router.delete('/:modelName/:id', masterController.remove);

export default router;
