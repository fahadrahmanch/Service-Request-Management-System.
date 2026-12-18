import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { NextFunction, Request, Response } from 'express';
import { requireRole } from '../src/middleware/role.js';

interface MockResponse {
  statusCode: number | null;
  body: unknown;
  status: (code: number) => MockResponse;
  json: (payload: unknown) => MockResponse;
}

function createMockResponse(): MockResponse {
  const res: MockResponse = {
    statusCode: null,
    body: null,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(payload: unknown) {
      res.body = payload;
      return res;
    },
  };
  return res;
}

describe("requireRole('admin')", () => {
  it('returns 403 when user role is employee', () => {
    const middleware = requireRole('admin');
    const req = { user: { id: '507f1f77bcf86cd799439011', role: 'employee' } } as unknown as Request;
    const res = createMockResponse();
    let nextCalled = false;
    const next: NextFunction = () => {
      nextCalled = true;
    };

    middleware(req, res as unknown as Response, next);

    assert.equal(res.statusCode, 403);
    assert.equal(nextCalled, false);
  });

  it('calls next() when user role is admin', () => {
    const middleware = requireRole('admin');
    const req = { user: { id: '507f1f77bcf86cd799439012', role: 'admin' } } as unknown as Request;
    const res = createMockResponse();
    let nextCalled = false;
    const next: NextFunction = () => {
      nextCalled = true;
    };

    middleware(req, res as unknown as Response, next);

    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, null);
  });
});

