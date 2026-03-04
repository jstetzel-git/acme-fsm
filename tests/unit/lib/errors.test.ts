import { describe, it, expect } from 'vitest';
import {
  AppError,
  NotFoundError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  ConflictError,
} from '../../../src/lib/errors.js';

describe('AppError', () => {
  it('stores statusCode, message, and details', () => {
    const err = new AppError(418, "I'm a teapot", { hint: 'brew coffee' });
    expect(err.statusCode).toBe(418);
    expect(err.message).toBe("I'm a teapot");
    expect(err.details).toEqual({ hint: 'brew coffee' });
  });

  it('is an instance of Error', () => {
    const err = new AppError(500, 'oops');
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
  });

  it('sets name to class name', () => {
    const err = new AppError(500, 'oops');
    expect(err.name).toBe('AppError');
  });

  it('works without details', () => {
    const err = new AppError(400, 'bad');
    expect(err.details).toBeUndefined();
  });
});

describe('NotFoundError', () => {
  it('uses status 404', () => {
    const err = new NotFoundError();
    expect(err.statusCode).toBe(404);
    expect(err).toBeInstanceOf(AppError);
  });

  it('has a default message', () => {
    expect(new NotFoundError().message).toBe('Resource not found');
  });

  it('accepts a custom message and details', () => {
    const err = new NotFoundError('Customer not found', { id: '123' });
    expect(err.message).toBe('Customer not found');
    expect(err.details).toEqual({ id: '123' });
  });
});

describe('ValidationError', () => {
  it('uses status 400', () => {
    expect(new ValidationError().statusCode).toBe(400);
  });

  it('has a default message', () => {
    expect(new ValidationError().message).toBe('Validation failed');
  });
});

describe('UnauthorizedError', () => {
  it('uses status 401', () => {
    expect(new UnauthorizedError().statusCode).toBe(401);
  });

  it('has a default message', () => {
    expect(new UnauthorizedError().message).toBe('Unauthorized');
  });
});

describe('ForbiddenError', () => {
  it('uses status 403', () => {
    expect(new ForbiddenError().statusCode).toBe(403);
  });

  it('has a default message', () => {
    expect(new ForbiddenError().message).toBe('Forbidden');
  });
});

describe('ConflictError', () => {
  it('uses status 409', () => {
    expect(new ConflictError().statusCode).toBe(409);
  });

  it('has a default message', () => {
    expect(new ConflictError().message).toBe('Conflict');
  });
});

describe('instanceof checks across subclasses', () => {
  it('NotFoundError instanceof AppError', () => {
    expect(new NotFoundError()).toBeInstanceOf(AppError);
  });

  it('ValidationError instanceof AppError', () => {
    expect(new ValidationError()).toBeInstanceOf(AppError);
  });

  it('UnauthorizedError instanceof AppError', () => {
    expect(new UnauthorizedError()).toBeInstanceOf(AppError);
  });

  it('ForbiddenError instanceof AppError', () => {
    expect(new ForbiddenError()).toBeInstanceOf(AppError);
  });

  it('ConflictError instanceof AppError', () => {
    expect(new ConflictError()).toBeInstanceOf(AppError);
  });
});
