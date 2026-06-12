import mongoose, { Schema, Model } from 'mongoose';
import { Client } from '@/types';

const ClientSchema = new Schema<Client>(
  {
    name: { type: String, required: true },
    logo: { type: String },
    accountExecutive: { type: String, required: true },
    solutionsEngineer: { type: String, required: true },
    org62Link: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const ClientModel: Model<Client> =
  mongoose.models.Client || mongoose.model<Client>('Client', ClientSchema);

export default ClientModel;
