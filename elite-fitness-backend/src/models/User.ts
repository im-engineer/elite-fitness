// src/models/User.ts
import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

// Base interface (common to all roles)
export interface IUser extends Document {
  email: string;
  password: string;
  role: 'admin' | 'receptionist' | 'trainer' | 'member';
  fullName: string;           // Make it required here if every user needs it
  contact?: string;
  status: 'active' | 'inactive' | 'suspended';
  avatar?: string;
  settings?: {
    notifications: boolean;
    theme: string;
    language: string;
  };
  createdAt?: Date;   // ✅ add this
  updatedAt?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Base schema
const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false, // don't return password by default
    },
    role: {
      type: String,
      required: true,
      enum: ['admin', 'receptionist', 'trainer', 'member'],
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    contact: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'suspended'],
      default: 'active',
    },
    avatar: {
      type: String,
    },
    settings: {
      notifications: { type: Boolean, default: true },
      theme: { type: String, default: 'light' },
      language: { type: String, default: 'en' },
    },
  },
  {
    discriminatorKey: 'role',
    timestamps: true, // This adds createdAt + updatedAt automatically
  }
);

// Pre-save hook: hash password (async version without next parameter)
UserSchema.pre('save', async function () {
  // 'this' is the document being saved
  if (!this.isModified('password')) {
    return; // No need for next() — Mongoose handles it
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Base model
const User = mongoose.model<IUser>('User', UserSchema);

export default User;