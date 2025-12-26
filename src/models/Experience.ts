import mongoose, { Document, Schema } from 'mongoose';
import { IExperience } from '../types';

export interface IExperienceDocument extends IExperience, Document {}

const experienceSchema = new Schema<IExperienceDocument>(
  {
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
    },
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    jobType: {
      type: String,
      required: [true, 'Job type is required'],
      enum: {
        values: ['Contract', 'Full Time', 'Part Time'],
        message: '{VALUE} is not a valid job type',
      },
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    jobPlace: {
      type: String,
      required: [true, 'Job place is required'],
      enum: {
        values: ['Hybrid', 'Onsite', 'Remote'],
        message: '{VALUE} is not a valid job place',
      },
    },
    jobDescription: {
      type: String,
      required: [true, 'Job description is required'],
      trim: true,
    },
    keyImpacts: {
      type: [String],
      required: [true, 'At least one key impact is required'],
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: 'At least one key impact must be provided',
      },
    },
    keywords: {
      type: [String],
      default: [],
    },
    companyLogo: {
      type: String,
      trim: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
experienceSchema.index({ startDate: -1 });
experienceSchema.index({ isCurrent: 1, isActive: 1 });
experienceSchema.index({ displayOrder: 1 });

export default mongoose.model<IExperienceDocument>('Experience', experienceSchema);