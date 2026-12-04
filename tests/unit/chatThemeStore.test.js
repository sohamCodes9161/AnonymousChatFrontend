import { describe, it, expect, beforeEach } from 'vitest';
import { useChatThemeStore } from '../../src/stores/chatThemeStore.js';

beforeEach(() => {
  localStorage.clear();
  useChatThemeStore.setState({ global: {}, byChat: {} });
});

describe('chat theme store', () => {
  it('sets a theme for a single chat only', () => {
    useChatThemeStore.getState().setTheme('c1', { wallpaper: 'grid' }, 'chat');
    const { global, byChat } = useChatThemeStore.getState();
    expect(byChat.c1).toEqual({ wallpaper: 'grid' });
    expect(global).toEqual({});
  });

  it('"all" changes the default and clears the same field from per-chat overrides', () => {
    const s = useChatThemeStore.getState();
    s.setTheme('c1', { wallpaper: 'grid', bubble: 'rose' }, 'chat');
    s.setTheme('c1', { wallpaper: 'dusk' }, 'all');

    const { global, byChat } = useChatThemeStore.getState();
    expect(global).toEqual({ wallpaper: 'dusk' });
    expect(byChat.c1).toEqual({ bubble: 'rose' }); // wallpaper override removed, bubble kept
  });

  it('persists to localStorage and can reset one chat', () => {
    const s = useChatThemeStore.getState();
    s.setTheme('c1', { bubble: 'teal' }, 'chat');
    expect(JSON.parse(localStorage.getItem('chatThemes.v1')).byChat.c1).toEqual({ bubble: 'teal' });

    s.resetChat('c1');
    expect(useChatThemeStore.getState().byChat.c1).toBeUndefined();
  });
});
