import { Router } from 'express';
import * as rujukanController from './rujukan.controller';

const router = Router();

router.get('/', rujukanController.getAll);

router.get('/:id', rujukanController.getById);

router.post('/', rujukanController.create);

router.put('/:id', rujukanController.update);

router.delete('/:id', rujukanController.remove);

export default router;
