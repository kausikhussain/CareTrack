import mongoose, { Document, Schema } from 'mongoose';

export enum ReminderType {
    MEDICINE = 'medicine',
    FOLLOW_UP = 'follow_up',
    REFILL = 'refill'
}

export interface IReminder extends Document {
    userId: mongoose.Types.ObjectId;
    type: ReminderType;
    referenceId?: mongoose.Types.ObjectId; // Medicine or Appointment ID
    time: Date;
    status: 'pending' | 'completed' | 'missed';
    message: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReminderSchema: Schema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: Object.values(ReminderType), required: true },
    referenceId: { type: Schema.Types.ObjectId },
    time: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'completed', 'missed'], default: 'pending' },
    message: { type: String, required: true }
}, { timestamps: true });

export default mongoose.models.Reminder || mongoose.model<IReminder>('Reminder', ReminderSchema);
