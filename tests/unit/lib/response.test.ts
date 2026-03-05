import { describe, it, expect } from 'vitest';
import { success, error } from '../../../src/lib/response.js';

describe('success()', () => {
  it('returns success:true with data', () => {
    const result = success({ id: '1', name: 'Acme' });
    expect(result).toEqual({ success: true, data: { id: '1', name: 'Acme' } });
  });

  it('includes meta when provided', () => {
    const meta = { total: 100, page: 2, perPage: 10, totalPages: 10 };
    const result = success(['a', 'b'], meta);
    expect(result.meta).toEqual(meta);
    expect(result.success).toBe(true);
  });

  it('omits meta when not provided', () => {
    const result = success(null);
    expect(result).not.toHaveProperty('meta');
  });

  it('handles array data', () => {
    const result = success([1, 2, 3]);
    expect(result.data).toEqual([1, 2, 3]);
  });

  it('handles null data', () => {
    const result = success(null);
    expect(result.data).toBeNull();
  });
});

describe('error()', () => {
  it('returns success:false with message', () => {
    const result = error('Something went wrong');
    expect(result).toEqual({ success: false, message: 'Something went wrong' });
  });

  it('includes details when provided', () => {
    const details = [{ field: 'email', message: 'Invalid format' }];
    const result = error('Validation failed', details);
    expect(result.details).toEqual(details);
    expect(result.success).toBe(false);
  });

  it('omits details when not provided', () => {
    const result = error('Not found');
    expect(result).not.toHaveProperty('details');
  });

  it('handles object details', () => {
    const result = error('Conflict', { existing: 'foo@bar.com' });
    expect(result.details).toEqual({ existing: 'foo@bar.com' });
  });
});
