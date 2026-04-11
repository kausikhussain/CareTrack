import mongoose, { Document, Schema } from 'mongoose';

export enum MedicineTiming {
    MORNING = 'morning',
    AFTERNOON = 'afternoon',
    EVENING = 'evening',
    NIGHT = 'night'
}

export interface IMedicine extends Document {
    patientId: mongoose.Types.ObjectId;
    doctorId?: mongoose.Types.ObjectId;
    name: string;
    dosage: string;
    timing: MedicineTiming[];
    durationDays: number;
    startDate: Date;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const MedicineSchema: Schema = new Schema({
    patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    timing: [{ type: String, enum: Object.values(MedicineTiming) }],
    durationDays: { type: Number, required: true },
    startDate: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.models.Medicine || mongoose.model<IMedicine>('Medicine', MedicineSchema);
