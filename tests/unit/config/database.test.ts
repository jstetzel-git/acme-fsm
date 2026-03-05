import { vi, describe, it, expect, beforeEach } from 'vitest';

const { MockPrismaClient, mockPrismaInstance } = vi.hoisted(() => {
  const mockPrismaInstance = { $connect: vi.fn(), $disconnect: vi.fn() };
  const MockPrismaClient = vi.fn(() => mockPrismaInstance);
  return { MockPrismaClient, mockPrismaInstance };
});

vi.mock('@prisma/client', () => ({
  PrismaClient: MockPrismaClient,
}));

describe('database config', () => {
  const originalNodeEnv = process.env['NODE_ENV'];

  beforeEach(() => {
    vi.resetModules();
    MockPrismaClient.mockClear();
    const g = globalThis as Record<string, unknown>;
    delete g['prisma'];
    process.env['NODE_ENV'] = originalNodeEnv;
  });

  it('exports a PrismaClient instance', async () => {
    const { default: prisma } = await import('../../../src/config/database.js');
    expect(prisma).toBe(mockPrismaInstance);
  });

  it('instantiates PrismaClient exactly once', async () => {
    await import('../../../src/config/database.js');
    expect(MockPrismaClient).toHaveBeenCalledOnce();
  });

  it('enables query logging in development mode', async () => {
    process.env['NODE_ENV'] = 'development';
    await import('../../../src/config/database.js');
    const options = MockPrismaClient.mock.calls[0]?.[0] as { log: string[] };
    expect(options.log).toContain('query');
    expect(options.log).toContain('info');
    expect(options.log).toContain('warn');
    expect(options.log).toContain('error');
  });

  it('omits query logging in production mode', async () => {
    process.env['NODE_ENV'] = 'production';
    await import('../../../src/config/database.js');
    const options = MockPrismaClient.mock.calls[0]?.[0] as { log: string[] };
    expect(options.log).not.toContain('query');
    expect(options.log).not.toContain('info');
    expect(options.log).toContain('warn');
    expect(options.log).toContain('error');
  });

  it('stores the instance on globalThis in development', async () => {
    process.env['NODE_ENV'] = 'development';
    const { default: prisma } = await import('../../../src/config/database.js');
    const g = globalThis as Record<string, unknown>;
    expect(g['prisma']).toBe(prisma);
  });

  it('does not store the instance on globalThis in production', async () => {
    process.env['NODE_ENV'] = 'production';
    await import('../../../src/config/database.js');
    const g = globalThis as Record<string, unknown>;
    expect(g['prisma']).toBeUndefined();
  });

  it('reuses an existing globalThis instance without creating a new one', async () => {
    const existingInstance = { $connect: vi.fn(), $disconnect: vi.fn() };
    (globalThis as Record<string, unknown>)['prisma'] = existingInstance;

    const { default: prisma } = await import('../../../src/config/database.js');
    expect(prisma).toBe(existingInstance);
    expect(MockPrismaClient).not.toHaveBeenCalled();
  });
});
