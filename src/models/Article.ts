import mongoose, { Document, Schema } from 'mongoose';
import { IArticle } from '../types';

export interface IArticleDocument extends IArticle, Document {}

const articleSchema = new Schema<IArticleDocument>(
  {
    title: {
      type: String,
      required: [true, 'Article title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Article slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        'Slug must be lowercase with hyphens only',
      ],
    },
    bannerImage: {
      type: String,
      trim: true,
    },
    publishedDate: {
      type: Date,
      default: Date.now,
    },
    readTime: {
      type: Number,
      required: [true, 'Read time is required'],
      min: [1, 'Read time must be at least 1 minute'],
    },
    excerpt: {
      type: String,
      required: [true, 'Article excerpt is required'],
      trim: true,
      maxlength: [300, 'Excerpt cannot exceed 300 characters'],
    },
    content: {
      type: String,
      required: [true, 'Article content is required'],
    },
    tags: {
      type: [String],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
      min: [0, 'Views cannot be negative'],
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
articleSchema.index({ slug: 1 });
articleSchema.index({ isPublished: 1, publishedDate: -1 });
articleSchema.index({ tags: 1 });
articleSchema.index({ displayOrder: 1 });

// Method to increment views
articleSchema.methods.incrementViews = function () {
  this.views += 1;
  return this.save();
};

export default mongoose.model<IArticleDocument>('Article', articleSchema);