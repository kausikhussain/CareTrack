import { Request, Response } from 'express';
import Prescription from '../models/Prescription';
import { AuthRequest } from '../middleware/authMiddleware';

export const uploadPrescription = async (req: AuthRequest, res: Response) => {
    try {
        const { fileUrl, medicines, notes } = req.body;
        // In a real app, fileUrl typically comes from file upload middleware (like multer + cloudinary)
        const prescription = await Prescription.create({
            patientId: req.user?._id,
            fileUrl,
            medicines: medicines || [],
            notes
        });
        res.status(201).json(prescription);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getPrescriptions = async (req: AuthRequest, res: Response) => {
    try {
        const prescriptions = await Prescription.find({ patientId: req.user?._id }).populate('medicines');
        res.json(prescriptions);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
