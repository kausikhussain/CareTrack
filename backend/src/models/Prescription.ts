import mongoose, { Document, Schema } from 'mongoose';

export interface IPrescription extends Document {
    patientId: mongoose.Types.ObjectId;
    doctorId?: mongoose.Types.ObjectId;
    fileUrl: string;       // Hosted on Cloudinary
    ocrText?: string;      // Extracted text if OCR is used
    medicines: mongoose.Types.ObjectId[];
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

const PrescriptionSchema: Schema = new Schema({
    patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: 'User' },
    fileUrl: { type: String, required: true },
    ocrText: { type: String },
    medicines: [{ type: Schema.Types.ObjectId, ref: 'Medicine' }],
    notes: { type: String }
}, { timestamps: true });

export default mongoose.models.Prescription || mongoose.model<IPrescription>('Prescription', PrescriptionSchema);
