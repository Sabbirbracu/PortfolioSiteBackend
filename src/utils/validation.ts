// eslint-disable-next-line @typescript-eslint/no-require-imports
const { body } = require('express-validator');

// Auth validation rules
export const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .trim()
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

export const changePasswordValidation = [
  body('currentPassword')
    .trim()
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .trim()
    .notEmpty()
    .withMessage('New password is required')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .custom((value: string, { req }: { req: any }) => {
      if (value === req.body.currentPassword) {
        throw new Error('New password must be different from current password');
      }
      return true;
    }),
];

// Contact validation rules
export const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('subject')
    .trim()
    .notEmpty()
    .withMessage('Subject is required')
    .isLength({ min: 5, max: 200 })
    .withMessage('Subject must be between 5 and 200 characters'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters'),
];

// Project validation rules
export const projectValidation = [
  body('projectName')
    .trim()
    .notEmpty()
    .withMessage('Project name is required'),
  body('projectYear')
    .trim()
    .notEmpty()
    .withMessage('Project year is required'),
  body('projectDescription')
    .trim()
    .notEmpty()
    .withMessage('Project description is required'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('projectType')
    .trim()
    .notEmpty()
    .withMessage('Project type is required')
    .isIn(['Personal', 'Client', 'Open Source', 'Freelance', 'Company'])
    .withMessage('Invalid project type'),
  body('techKeywords')
    .isArray({ min: 1 })
    .withMessage('At least one tech keyword is required'),
  body('liveLink')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid URL'),
  body('githubRepo')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid GitHub URL'),
];

// Skill validation rules
export const skillValidation = [
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('displayOrder')
    .isInt({ min: 0 })
    .withMessage('Display order must be a positive number'),
  body('skills')
    .isArray({ min: 1 })
    .withMessage('At least one skill is required'),
];

// Experience validation rules
export const experienceValidation = [
  body('duration')
    .trim()
    .notEmpty()
    .withMessage('Duration is required'),
  body('startDate')
    .isISO8601()
    .withMessage('Valid start date is required'),
  body('jobTitle')
    .trim()
    .notEmpty()
    .withMessage('Job title is required'),
  body('jobType')
    .isIn(['Contract', 'Full Time', 'Part Time'])
    .withMessage('Invalid job type'),
  body('companyName')
    .trim()
    .notEmpty()
    .withMessage('Company name is required'),
  body('jobPlace')
    .isIn(['Hybrid', 'Onsite', 'Remote'])
    .withMessage('Invalid job place'),
  body('jobDescription')
    .trim()
    .notEmpty()
    .withMessage('Job description is required'),
  body('keyImpacts')
    .isArray({ min: 1 })
    .withMessage('At least one key impact is required'),
];

// Article validation rules
export const articleValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required'),
  body('slug')
    .trim()
    .notEmpty()
    .withMessage('Slug is required')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Slug must be lowercase with hyphens only'),
  body('readTime')
    .isInt({ min: 1 })
    .withMessage('Read time must be at least 1 minute'),
  body('excerpt')
    .trim()
    .notEmpty()
    .withMessage('Excerpt is required')
    .isLength({ max: 300 })
    .withMessage('Excerpt cannot exceed 300 characters'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required'),
];

// Stats validation rules
export const statsValidation = [
  body('totalProjects')
    .isInt({ min: 0 })
    .withMessage('Total projects must be a positive number'),
  body('yearsOfExperience')
    .isInt({ min: 0 })
    .withMessage('Years of experience must be a positive number'),
];