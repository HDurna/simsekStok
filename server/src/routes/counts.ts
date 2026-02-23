import { Router } from 'express';
import { baslatSayim, kapatSayim, updateSayimKalem } from '../controllers/countController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);

// Sayım yetkileri
router.post('/baslat', authorize(['Admin', 'MagazaSorumlusu']), baslatSayim);
router.post('/:id/kapat', authorize(['Admin', 'MagazaSorumlusu']), kapatSayim);
router.put('/kalem/:kalemId', authorize(['Admin', 'MagazaSorumlusu', 'Personel']), updateSayimKalem);

export default router;
