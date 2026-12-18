import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loginSchema } from '../src/validators/authValidator.js';
import { createRequestSchema } from '../src/validators/requestValidator.js';

describe('loginSchema', () => {
  it('accepts a valid login payload', () => {
    const result = loginSchema.safeParse({
      email: 'admin@example.com',
      password: 'password123',
    });

    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.email, 'admin@example.com');
      assert.equal(result.data.password, 'password123');
    }
  });

  it('rejects an invalid email', () => {
    const result = loginSchema.safeParse({
      email: 'not-an-email',
      password: 'password123',
    });

    assert.equal(result.success, false);
  });
});

describe('createRequestSchema', () => {
  it('accepts a valid service request payload and defaults priority to medium', () => {
    const result = createRequestSchema.safeParse({
      title: 'Repair HVAC unit',
      description: 'Third floor cooling is not working.',
    });

    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.title, 'Repair HVAC unit');
      assert.equal(result.data.priority, 'medium');
    }
  });

  it('rejects when a required field is missing', () => {
    const result = createRequestSchema.safeParse({
      title: 'Repair HVAC unit',
    });

    assert.equal(result.success, false);
  });
});

