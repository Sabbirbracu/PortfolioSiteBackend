import mongoose, { Schema, Document } from 'mongoose';
import { ISkill } from '../types';

export interface ISkillDocument extends ISkill, Document {}

const skillSchema = new Schema<ISkillDocument>(
  {
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      trim: true,
      unique: true,
    },
    displayOrder: {
      type: Number,
      required: [true, 'Display order is required'],
      default: 0,
    },
    skills: {
      type: [String],
      required: [true, 'At least one skill is required'],
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: 'At least one skill must be provided',
      },
    },
    icon: {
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

// Index for sorting by display order
skillSchema.index({ displayOrder: 1, isActive: 1 });

export default mongoose.model<ISkillDocument>('Skill', skillSchema);