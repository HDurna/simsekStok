import { Router } from 'express';
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);

router.get('/', getAllProducts);
router.get('/:id', getProductById);
// Yalnızca Admin ve Mağaza Sorumlusu ekleme, silme, güncelleme yapabilir
router.post('/', authorize(['Admin', 'MagazaSorumlusu']), createProduct);
router.put('/:id', authorize(['Admin', 'MagazaSorumlusu']), updateProduct);
router.delete('/:id', authorize(['Admin']), deleteProduct); // Sadece Admin silebilir

export default router;
