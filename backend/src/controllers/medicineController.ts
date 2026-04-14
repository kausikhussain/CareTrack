import { Request, Response } from 'express';
import Medicine from '../models/Medicine';
import { AuthRequest } from '../middleware/authMiddleware';

export const addMedicine = async (req: AuthRequest, res: Response) => {
    try {
        const { name, dosage, timing, durationDays } = req.body;
        
        const medicine = await Medicine.create({
            patientId: req.user?._id,
            name,
            dosage,
            timing,
            durationDays
        });

        res.status(201).json(medicine);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getMedicines = async (req: AuthRequest, res: Response) => {
    try {
        const medicines = await Medicine.find({ patientId: req.user?._id });
        res.json(medicines);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
