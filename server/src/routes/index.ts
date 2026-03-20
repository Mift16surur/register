import { Router } from 'express';
import authRoutes from '../modules/auth/auth.route';
import masterRoutes from '../modules/master/master.route';
import hrisRoutes from '../modules/hris/hris.route';
import sdmkRoutes from '../modules/sdmk/sdmk.route';
// import { ... } from ... ; // Future main modules like 'register' go here

const router = Router();

router.use('/auth', authRoutes);
router.use('/master', masterRoutes);
router.use('/hris', hrisRoutes);
router.use('/sdmk', sdmkRoutes);

export default router;
