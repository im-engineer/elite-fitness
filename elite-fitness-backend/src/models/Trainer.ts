// src/models/Trainer.ts
import mongoose, { Schema } from 'mongoose';
import User, { IUser } from './User';   // ← add this line (import IUser too)

// Trainer-specific interface
export interface ITrainer extends IUser {
  experience: string;
  specialization: string[];
  certifications: string[];
  bio?: string;
  rating: number;
  activeClients: number;
}

// Trainer discriminator schema
const trainerSchema = new Schema<ITrainer>({
  experience: {
    type: String,
    required: [true, 'Experience (in years) is required for trainers'],
  },
  specialization: {
    type: [String],
    required: [true, 'At least one specialization is required'],
    default: [],
  },
  certifications: {
    type: [String],
    required: [true, 'At least one certification is required'],
    default: [],
  },
  bio: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  activeClients: {
    type: Number,
    default: 0,
    min: 0,
  },
});

// Trainer model (discriminator)
const Trainer = User.discriminator<ITrainer>('trainer', trainerSchema);

export default Trainer;