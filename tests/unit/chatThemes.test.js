import { describe, it, expect } from 'vitest';
import { resolveTheme, WALLPAPERS, BUBBLE_COLORS, DEFAULT_THEME } from '../../src/theme/chatThemes.js';

// Number of comma-separated items, ignoring commas inside (nested) parentheses.
function topLevelCount(value) {
  let depth = 0;
  let items = 1;
  for (const ch of value) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
    else if (ch === ',' && depth === 0) items += 1;
  }
  return items;
}

describe('resolveTheme', () => {
  it('falls back to the defaults for missing or unknown settings', () => {
    expect(resolveTheme(undefined).wallpaper).toBe(DEFAULT_THEME.wallpaper);
    const odd = resolveTheme({ wallpaper: 'does-not-exist', bubble: 'nope' });
    expect(odd.wallpaperStyle).toEqual(WALLPAPERS[0].style());
  });

  it('lets the default bubble follow the app accent (no explicit colours)', () => {
    expect(resolveTheme({ bubble: 'default' }).bubbleVars).toEqual({});
  });

  it('sets explicit bubble colour variables for other presets', () => {
    const teal = BUBBLE_COLORS.find((b) => b.id === 'teal');
    expect(resolveTheme({ bubble: 'teal' }).bubbleVars).toEqual({
      '--bubble-sent-a': teal.a,
      '--bubble-sent-b': teal.b,
    });
  });

  it('every wallpaper keeps its layer lists aligned (image/size/repeat)', () => {
    for (const w of WALLPAPERS) {
      const { backgroundImage, backgroundSize, backgroundRepeat } = w.style();
      if (!backgroundImage) continue; // "plain"
      const count = topLevelCount;
      expect(count(backgroundSize), w.id).toBe(count(backgroundImage));
      expect(count(backgroundRepeat), w.id).toBe(count(backgroundImage));
    }
  });
});
