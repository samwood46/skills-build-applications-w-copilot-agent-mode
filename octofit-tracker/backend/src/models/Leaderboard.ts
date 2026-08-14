import { Schema, model } from 'mongoose';

export interface ILeaderboardEntry {
  _id?: string;
  userId: string;
  username: string;
  points: number;
  rank: number;
  team?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const leaderboardSchema = new Schema<ILeaderboardEntry>(
  {
    userId: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    points: { type: Number, required: true },
    rank: { type: Number, required: true },
    team: String,
  },
  { timestamps: true }
);

export const Leaderboard = model<ILeaderboardEntry>('Leaderboard', leaderboardSchema);
