import { describe, it, expect } from 'vitest';
import { messagePreviewText } from '../../src/utils/messagePreview.js';

describe('messagePreviewText', () => {
  it.each([
    [{ type: 'text', content: { text: 'hello' } }, 'hello'],
    [{ type: 'image', content: {} }, '📷 Photo'],
    [{ type: 'image', content: { caption: 'sunset' } }, '📷 sunset'],
    [{ type: 'gif', content: {} }, '🎞️ GIF'],
    [{ type: 'voice', content: {} }, '🎤 Voice message'],
    [{ type: 'text', status: 'deleted', content: { text: 'secret' } }, '[deleted]'],
    [null, 'Original message'],
  ])('describes %j as %j', (message, expected) => {
    expect(messagePreviewText(message)).toBe(expected);
  });
});
