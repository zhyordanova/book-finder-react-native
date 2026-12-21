import { formatAuthors } from '../formatAuthors';

describe('formatAuthors', () => {
  it('trims, filters empty values and joins authors', () => {
    expect(formatAuthors(['  Alice ', '', ' Bob  '])).toBe('Alice, Bob');
  });

  it('uses fallback for missing or empty authors', () => {
    expect(formatAuthors()).toBe('Unknown author');
    expect(formatAuthors(['', '   '])).toBe('Unknown author');
  });
});
