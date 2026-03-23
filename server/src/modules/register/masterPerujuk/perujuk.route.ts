import { Router } from 'express';
import * as perujukController from './perujuk.controller';

const router = Router();

router.get('/', perujukController.getAll);

router.get('/:id', perujukController.getById);

router.post('/', perujukController.create);

router.put('/:id', perujukController.update);

router.delete('/:id', perujukController.remove);

export default router;
