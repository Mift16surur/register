import { Router } from 'express';
import pegawaiRoutes from './pegawai/pegawai.route';
import pekerjaanRoutes from './pekerjaan/pekerjaan.route';
import diklatRoutes from './diklat/diklat.route';
import pendidikanRoutes from './pendidikan/pendidikan.route';

const router = Router();

router.use('/pegawai', pegawaiRoutes);
router.use('/pekerjaan', pekerjaanRoutes);
router.use('/diklat', diklatRoutes);
router.use('/pendidikan', pendidikanRoutes);

export default router;
