import { Router } from 'express';
import { getAllSettings, updateSettings } from '../controllers/settingController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);
router.get('/', getAllSettings);
router.post('/', authorize(['Admin']), updateSettings);

export default router;
