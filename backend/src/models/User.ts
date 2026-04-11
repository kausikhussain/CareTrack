import mongoose, { Document, Schema } from 'mongoose';

export enum UserRole {
    PATIENT = 'patient',
    DOCTOR = 'doctor',
    ADMIN = 'admin'
}

export interface IUser extends Document {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    profileData?: {
        age?: number;
        gender?: string;
        medicalHistory?: string[];
        phone?: string;
        address?: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.PATIENT },
    profileData: {
        age: { type: Number },
        gender: { type: String },
        medicalHistory: [{ type: String }],
        phone: { type: String },
        address: { type: String }
    }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
