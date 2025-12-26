import { Request } from 'express';

// Extend Express Request to include user from JWT
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Stats Types
export interface IStats {
  totalProjects: number;
  yearsOfExperience: number;
}

// Project Types
export interface IProject {
  projectYear: string;
  projectName: string;
  projectDescription: string;
  liveLink?: string;
  githubRepo?: string;
  category: string;
  techKeywords: string[];
  projectType: string;
  featured?: boolean;
  displayOrder?: number;
  thumbnail?: string;
  isActive?: boolean;
}

// Skill Types
export interface ISkill {
  category: string;
  displayOrder: number;
  skills: string[];
  icon?: string;
  isActive?: boolean;
}

// Experience Types
export interface IExperience {
  duration: string;
  startDate: Date;
  endDate?: Date;
  jobTitle: string;
  jobType: 'Contract' | 'Full Time' | 'Part Time';
  companyName: string;
  jobPlace: 'Hybrid' | 'Onsite' | 'Remote';
  jobDescription: string;
  keyImpacts: string[];
  keywords: string[];
  companyLogo?: string;
  displayOrder?: number;
  isCurrent?: boolean;
  isActive?: boolean;
}

// Article Types
export interface IArticle {
  title: string;
  slug: string;
  bannerImage?: string;
  publishedDate?: Date;
  readTime: number;
  excerpt: string;
  content: string;
  tags?: string[];
  isPublished?: boolean;
  views?: number;
  displayOrder?: number;
}

// Contact Types
export interface IContact {
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead?: boolean;
  repliedAt?: Date;
  ipAddress?: string;
  userAgent?: string;
}

// Admin Types
export interface IAdmin {
  email: string;
  password: string;
  name?: string;
  lastLogin?: Date;
}