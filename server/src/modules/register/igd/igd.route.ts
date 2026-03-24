import { Router } from 'express';
import * as igdController from './igd.controller';
import multer from 'multer';

// Use memory storage for simplicity when handling file uploads
const upload = multer({ storage: multer.memoryStorage() });

const router = Router();

router.get('/', igdController.getAll);

router.get('/:id', igdController.getById);

router.post('/', igdController.create);

router.put('/:id', igdController.update);

router.delete('/:id', igdController.remove);

router.get('/verify-rujukan/:idKunjungan', igdController.checkReferral);
router.post('/import', upload.single('file'), igdController.importExcel);

export default router;
