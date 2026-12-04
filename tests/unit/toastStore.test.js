import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { toast, useToastStore } from '../../src/stores/toastStore.js';

beforeEach(() => {
  vi.useFakeTimers();
  useToastStore.setState({ toasts: [] });
});
afterEach(() => vi.useRealTimers());

describe('toast store', () => {
  it('adds a toast and removes it after its duration', () => {
    toast.success('Saved');
    expect(useToastStore.getState().toasts).toHaveLength(1);
    expect(useToastStore.getState().toasts[0]).toMatchObject({ message: 'Saved', variant: 'success' });

    vi.advanceTimersByTime(3500);
    expect(useToastStore.getState().toasts).toHaveLength(0);
  });

  it('keeps rich notifications on screen longer than simple toasts', () => {
    toast.notify({ title: 'Ada', body: 'hi' });
    vi.advanceTimersByTime(3500);
    expect(useToastStore.getState().toasts).toHaveLength(1);
    vi.advanceTimersByTime(2500);
    expect(useToastStore.getState().toasts).toHaveLength(0);
  });

  it('shows at most 4 toasts, dropping the oldest', () => {
    for (let i = 1; i <= 6; i++) toast.info(`m${i}`);
    expect(useToastStore.getState().toasts.map((t) => t.message)).toEqual(['m3', 'm4', 'm5', 'm6']);
  });
});
