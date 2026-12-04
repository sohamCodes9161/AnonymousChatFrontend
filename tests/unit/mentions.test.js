import { describe, it, expect } from 'vitest';
import { findActiveMention, splitMentions, extractMentions } from '../../src/utils/mentions.js';

describe('findActiveMention', () => {
  it('finds the fragment being typed right before the caret', () => {
    expect(findActiveMention('hey @ad', 7)).toEqual({ start: 4, query: 'ad' });
    expect(findActiveMention('@', 1)).toEqual({ start: 0, query: '' });
  });

  it('only looks at the text before the caret', () => {
    expect(findActiveMention('hey @ada lovelace', 7)).toEqual({ start: 4, query: 'ad' });
  });

  it('ignores email addresses and plain words', () => {
    expect(findActiveMention('mail me at foo@bar', 18)).toBeNull();
    expect(findActiveMention('no mention here', 15)).toBeNull();
  });

  it('is no longer active once a space follows the name', () => {
    expect(findActiveMention('@ada ', 5)).toBeNull();
  });
});

describe('splitMentions', () => {
  const members = new Set(['ada', 'bob_1']);

  it('splits text into plain and mention segments', () => {
    expect(splitMentions('hi @ada and @bob_1!', members)).toEqual([
      { text: 'hi ', mention: null },
      { text: '@ada', mention: 'ada' },
      { text: ' and ', mention: null },
      { text: '@bob_1', mention: 'bob_1' },
      { text: '!', mention: null },
    ]);
  });

  it('is case-insensitive but keeps the typed text', () => {
    expect(splitMentions('@ADA', members)).toEqual([{ text: '@ADA', mention: 'ada' }]);
  });

  it('does not highlight non-members or mid-word @', () => {
    expect(splitMentions('@stranger', members)).toEqual([{ text: '@stranger', mention: null }]);
    expect(splitMentions('x@ada', members)).toEqual([{ text: 'x@ada', mention: null }]);
  });

  it('returns the text untouched when there are no members to match', () => {
    expect(splitMentions('@ada', new Set())).toEqual([{ text: '@ada', mention: null }]);
    expect(splitMentions('', members)).toEqual([{ text: '', mention: null }]);
  });
});

describe('extractMentions', () => {
  const members = [
    { id: '1', username: 'Ada' },
    { id: '2', username: 'bob' },
    { id: '3', username: 'cy' },
  ];

  it('returns the ids of members actually mentioned, once each', () => {
    expect(extractMentions('@ada @ada and @cy', members)).toEqual(['1', '3']);
  });

  it('returns nothing when nobody is mentioned', () => {
    expect(extractMentions('just text', members)).toEqual([]);
  });
});
