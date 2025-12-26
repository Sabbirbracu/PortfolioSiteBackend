import mongoose, { Document, Schema } from 'mongoose';
import { IStats } from '../types';

export interface IStatsDocument extends IStats, Document {}

const statsSchema = new Schema<IStatsDocument>(
  {
    totalProjects: {
      type: Number,
      required: [true, 'Total projects count is required'],
      min: [0, 'Total projects cannot be negative'],
      default: 0,
    },
    yearsOfExperience: {
      type: Number,
      required: [true, 'Years of experience is required'],
      min: [0, 'Years of experience cannot be negative'],
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure only one stats document exists
statsSchema.index({}, { unique: true });

export default mongoose.model<IStatsDocument>('Stats', statsSchema);