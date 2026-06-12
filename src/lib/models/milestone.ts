import mongoose, { Schema, Model } from 'mongoose';
import { Milestone } from '@/types';

const MilestoneSchema = new Schema<Milestone>(
  {
    title: { type: String, required: true },
    deadline: { type: Date, required: true },
    description: { type: String },
    completed: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const MilestoneModel: Model<Milestone> =
  mongoose.models.Milestone || mongoose.model<Milestone>('Milestone', MilestoneSchema);

export default MilestoneModel;
