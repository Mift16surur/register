import { Router } from 'express';
import authRoutes from '../modules/auth/auth.route';
import masterRoutes from '../modules/master/master.route';
import hrisRoutes from '../modules/hris/hris.route';
import igdRoutes from '../modules/register/igd/igd.route';
import pasienRoutes from '../modules/pasien/pasien.route';
import sdmkRoutes from '../modules/sdmk/sdmk.route';
import perujukRoutes from '../modules/register/masterPerujuk/perujuk.route';
import rujukanRoutes from '../modules/register/rujukan/rujukan.route';
import dokterRoutes from '../modules/dokter/dokter.route';
import ibsRoutes from '../modules/register/ibs/ibs.route';
// import { ... } from ... ; // Future main modules like 'register' go here

const router = Router();

router.use('/auth', authRoutes);
router.use('/master', masterRoutes);
router.use('/hris', hrisRoutes);
router.use('/register/igd', igdRoutes);
router.use('/pasien', pasienRoutes);
router.use('/sdmk', sdmkRoutes);
router.use('/register/perujuk', perujukRoutes);
router.use('/register/rujukan', rujukanRoutes);
router.use('/register/ibs', ibsRoutes);
router.use('/dokter', dokterRoutes);

export default router;
