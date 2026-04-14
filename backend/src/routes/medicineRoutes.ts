import express from 'express';
import { addMedicine, getMedicines } from '../controllers/medicineController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .post(protect, addMedicine)
    .get(protect, getMedicines);

export default router;
