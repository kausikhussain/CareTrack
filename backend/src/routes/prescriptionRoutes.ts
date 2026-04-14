import express from 'express';
import { uploadPrescription, getPrescriptions } from '../controllers/prescriptionController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .post(protect, uploadPrescription)
    .get(protect, getPrescriptions);

export default router;
