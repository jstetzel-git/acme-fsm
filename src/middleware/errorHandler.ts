import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../lib/errors.js';
import { error } from '../lib/response.js';
import logger from '../lib/logger.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    logger.warn('Application error', {
      statusCode: err.statusCode,
      message: err.message,
      details: err.details,
    });
    res.status(err.statusCode).json(error(err.message, err.details));
    return;
  }

  const message =
    err instanceof Error ? err.message : 'An unexpected error occurred';

  logger.error('Unhandled error', {
    error: err instanceof Error ? err.stack : String(err),
  });

  const body =
    process.env['NODE_ENV'] === 'production'
      ? error('Internal server error')
      : error(message);

  res.status(500).json(body);
}
