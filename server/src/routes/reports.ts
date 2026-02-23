import { Router } from 'express';
import { getDailySalesReport, getLossReport } from '../controllers/reportController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);
router.use(authorize(['Admin', 'MagazaSorumlusu']));

router.get('/sales', getDailySalesReport);
router.get('/loss', getLossReport);

export default router;
