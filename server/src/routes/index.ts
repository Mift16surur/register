import { Router } from 'express';
import authRoutes from '../modules/auth/auth.route';
import masterRoutes from '../modules/master/master.route';
import hrisRoutes from '../modules/hris/hris.route';
import igdRoutes from '../modules/register/igd/igd.route';
import pasienRoutes from '../modules/pasien/pasien.route';
// import { ... } from ... ; // Future main modules like 'register' go here

const router = Router();

router.use('/auth', authRoutes);
router.use('/master', masterRoutes);
router.use('/hris', hrisRoutes);
router.use('/register/igd', igdRoutes);
router.use('/pasien', pasienRoutes);

export default router;
