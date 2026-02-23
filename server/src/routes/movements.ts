import { Router } from 'express';
import { getAllMovements, createMovement } from '../controllers/movementController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);

router.get('/', getAllMovements);
router.post('/', createMovement); // Sayım veya Excel dışı manuel girişler için

export default router;
