import { describe, it, expect } from 'vitest';
import { decodeJwtPayload } from '../../src/utils/decodeJwt.js';

const b64url = (obj) =>
  btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

describe('decodeJwtPayload', () => {
  it('extracts the payload of a base64url-encoded token', () => {
    const token = `${b64url({ alg: 'HS256' })}.${b64url({ sub: 'user-1', exp: 123 })}.sig`;
    expect(decodeJwtPayload(token)).toEqual({ sub: 'user-1', exp: 123 });
  });

  it('handles payloads that use URL-safe characters', () => {
    const token = `h.${b64url({ note: '??>>~~' })}.s`;
    expect(decodeJwtPayload(token)).toEqual({ note: '??>>~~' });
  });

  it('returns null for garbage instead of throwing', () => {
    expect(decodeJwtPayload('not-a-token')).toBeNull();
    expect(decodeJwtPayload(undefined)).toBeNull();
  });
});
