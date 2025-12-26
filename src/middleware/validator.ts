import { NextFunction, Request, Response } from 'express';
import { sendError } from '../utils/response';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { validationResult } = require('express-validator');

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Run all validations
    await Promise.all(validations.map((validation) => validation.run(req)));

    // Check for validation errors
    const errors = validationResult(req);
    
    if (errors.isEmpty()) {
      return next();
    }

    // Extract error messages
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errorMessages = errors.array().map((error: any) => error.msg as string);
    
    return sendError(res, errorMessages.join(', '), 400);
  };
};