import mongoose, { Schema, Model } from 'mongoose';
import { Opportunity } from '@/types';

const OpportunitySchema = new Schema<Opportunity>(
  {
    name: { type: String, required: true },
    clientId: { type: String, required: true, ref: 'Client' },
    stage: { type: String, required: true },
    closeDate: { type: Date, required: true },
    amount: { type: Number },
    slackChannel: { type: String },
    org62Link: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const OpportunityModel: Model<Opportunity> =
  mongoose.models.Opportunity || mongoose.model<Opportunity>('Opportunity', OpportunitySchema);

export default OpportunityModel;
