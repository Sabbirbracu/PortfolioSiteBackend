import mongoose, { Document, Schema } from 'mongoose';
import { IProject } from '../types';

export interface IProjectDocument extends IProject, Document {}

const projectSchema = new Schema<IProjectDocument>(
  {
    projectYear: {
      type: String,
      required: [true, 'Project year is required'],
      trim: true,
    },
    projectName: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    liveLink: {
      type: String,
      trim: true,
      match: [
        /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
        'Please provide a valid URL',
      ],
    },
    githubRepo: {
      type: String,
      trim: true,
      match: [
        /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
        'Please provide a valid GitHub URL',
      ],
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      trim: true,
    },
    techKeywords: {
      type: [String],
      required: [true, 'At least one tech keyword is required'],
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: 'At least one tech keyword is required',
      },
    },
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      enum: {
        values: ['Personal', 'Client', 'Open Source', 'Freelance', 'Company'],
        message: '{VALUE} is not a valid project type',
      },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    thumbnail: {
      type: String,
      trim: true,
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
projectSchema.index({ category: 1, isActive: 1 });
projectSchema.index({ featured: 1, isActive: 1 });
projectSchema.index({ displayOrder: 1 });
projectSchema.index({ projectYear: -1 });

export default mongoose.model<IProjectDocument>('Project', projectSchema);