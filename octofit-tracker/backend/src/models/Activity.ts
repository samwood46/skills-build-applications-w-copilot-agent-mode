import { Schema, model } from 'mongoose';

export interface IActivity {
  _id?: string;
  userId: string;
  type: string;
  duration: number; // in minutes
  distance?: number; // in km
  calories?: number;
  intensity: 'low' | 'medium' | 'high';
  pointsEarned: number;
  description?: string;
  date: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    userId: { type: String, required: true },
    type: { type: String, required: true },
    duration: { type: Number, required: true },
    distance: Number,
    calories: Number,
    intensity: { type: String, enum: ['low', 'medium', 'high'], required: true },
    pointsEarned: { type: Number, required: true },
    description: String,
    date: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

export const Activity = model<IActivity>('Activity', activitySchema);
