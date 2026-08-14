import { Schema, model } from 'mongoose';

export interface ITeam {
  _id?: string;
  name: string;
  description?: string;
  icon?: string;
  members: string[];
  totalPoints: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true, unique: true },
    description: String,
    icon: String,
    members: { type: [String], default: [] },
    totalPoints: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Team = model<ITeam>('Team', teamSchema);
