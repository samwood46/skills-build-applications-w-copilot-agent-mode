import { Schema, model } from 'mongoose';

export interface IWorkout {
  _id?: string;
  title: string;
  description: string;
  type: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  calories: number;
  exercises: string[];
  recommendedFor?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const workoutSchema = new Schema<IWorkout>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, required: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    duration: { type: Number, required: true },
    calories: { type: Number, required: true },
    exercises: { type: [String], required: true },
    recommendedFor: [String],
  },
  { timestamps: true }
);

export const Workout = model<IWorkout>('Workout', workoutSchema);
