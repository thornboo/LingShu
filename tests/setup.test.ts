import { describe, expect, it } from 'vitest';

describe('LingShu Core', () => {
  it('should pass basic math test', () => {
    expect(1 + 1).toBe(2);
  });

  it('should handle environment', () => {
    expect(typeof window).not.toBe('undefined');
  });
});
