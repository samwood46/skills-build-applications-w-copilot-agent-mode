import { Schema, model } from 'mongoose';

export interface IUser {
  _id?: string;
  username: string;
  email: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  profilePicture?: string;
  bio?: string;
  team?: string;
  points: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: String,
    firstName: String,
    lastName: String,
    profilePicture: String,
    bio: String,
    team: String,
    points: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
