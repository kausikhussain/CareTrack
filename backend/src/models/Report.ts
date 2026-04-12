import mongoose, { Document, Schema } from 'mongoose';

export enum ReportType {
    BLOOD_TEST = 'blood_test',
    X_RAY = 'x_ray',
    MRI = 'mri',
    CT_SCAN = 'ct_scan',
    OTHER = 'other'
}

export interface IReport extends Document {
    patientId: mongoose.Types.ObjectId;
    type: ReportType;
    title: string;
    fileUrl: string; // Cloudinary URL
    dateUploaded: Date;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReportSchema: Schema = new Schema({
    patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: Object.values(ReportType), required: true },
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },
    dateUploaded: { type: Date, default: Date.now },
    notes: { type: String }
}, { timestamps: true });

export default mongoose.models.Report || mongoose.model<IReport>('Report', ReportSchema);
