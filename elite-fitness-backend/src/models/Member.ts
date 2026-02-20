// src/models/Member.ts
import mongoose, { Schema } from 'mongoose';
import User, { IUser } from './User';
import Trainer from './Trainer';

// Member-specific interface (fixed: added status)
export interface IMember extends IUser {
  membershipType: 'Basic' | 'Standard' | 'Premium' | 'Elite';
  trainer?: mongoose.Types.ObjectId;
  joinDate: Date;
  lastVisit?: Date;
  goals: string[];
  streak: number;
  trainerName?: string;
  userQuery?: any; // for custom queries with population
}

// Member discriminator schema
const memberSchema = new Schema<IMember>({
  membershipType: {
    type: String,
    enum: ['Basic', 'Standard', 'Premium', 'Elite'],
    required: [true, 'Membership type is required'],
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // references a User with role 'trainer'
    default: null,
  },
  joinDate: {
    type: Date,
    default: Date.now,
  },
  lastVisit: {
    type: Date,
    default: null,
  },
  goals: [String],
  streak: {
    type: Number,
    default: 0,
  },
});

// Pre-save: new member with trainer & active → increment count
memberSchema.pre('save', async function () {
  if (this.isNew && this.trainer && this.status === 'active') {
    await Trainer.findByIdAndUpdate(this.trainer, {
      $inc: { activeClients: 1 },
    });
  }
});

// Pre-findOneAndUpdate: handle status/trainer changes
memberSchema.pre('findOneAndUpdate', async function () {
  const update = this.getUpdate() as any;
  const query = this.getQuery();

  const currentMember = await this.model.findOne(query);
  if (!currentMember) return;

  // Status changed to/from 'active'
  if (update.status) {
    const oldStatus = currentMember.status;
    const newStatus = update.status;

    if (oldStatus !== 'active' && newStatus === 'active' && currentMember.trainer) {
      await Trainer.findByIdAndUpdate(currentMember.trainer, {
        $inc: { activeMembersCount: 1 },
      });
    } else if (oldStatus === 'active' && newStatus !== 'active' && currentMember.trainer) {
      await Trainer.findByIdAndUpdate(currentMember.trainer, {
        $inc: { activeMembersCount: -1 },
      });
    }
  }

  // Trainer reassigned
  if (update.trainer !== undefined) {
    const oldTrainerId = currentMember.trainer?.toString();
    const newTrainerId = update.trainer?.toString();

    if (currentMember.status === 'active') {
      if (oldTrainerId) {
        await Trainer.findByIdAndUpdate(oldTrainerId, {
          $inc: { activeMembersCount: -1 },
        });
      }
      if (newTrainerId) {
        await Trainer.findByIdAndUpdate(newTrainerId, {
          $inc: { activeMembersCount: 1 },
        });
      }
    }
  }
});

// Pre-delete: decrement if active
memberSchema.pre('findOneAndDelete', async function () {
  const member = await this.model.findOne(this.getQuery());

  if (member && member.status === 'active' && member.trainer) {
    await Trainer.findByIdAndUpdate(member.trainer, {
      $inc: { activeMembersCount: -1 },
    });
  }
});

// Virtual: formatted last visit (no population needed here)
memberSchema.virtual('lastVisitAgo').get(function () {
  if (!this.lastVisit) return 'Never visited';
  const diffMs = Date.now() - this.lastVisit.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
});

// IMPORTANT: Do NOT add virtual 'trainerName' here — it won't work without population
// Instead, always populate in queries (see below)

const Member = User.discriminator<IMember>('member', memberSchema);

export default Member;