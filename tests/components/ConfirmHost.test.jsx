import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmHost } from '../../src/components/ConfirmHost.jsx';
import { confirm } from '../../src/stores/confirmStore.js';

describe('confirm() + <ConfirmHost />', () => {
  it('renders nothing until a confirmation is requested', () => {
    render(<ConfirmHost />);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('resolves true when the user confirms', async () => {
    render(<ConfirmHost />);
    let result;
    act(() => {
      result = confirm({ title: 'Block Ada?', message: 'This removes them as a friend.', confirmLabel: 'Block', danger: true });
    });

    expect(await screen.findByRole('alertdialog', { name: 'Block Ada?' })).toBeInTheDocument();
    expect(screen.getByText('This removes them as a friend.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Block' }));
    await expect(result).resolves.toBe(true);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('resolves false on Cancel and on Escape', async () => {
    render(<ConfirmHost />);

    let first;
    act(() => {
      first = confirm({ title: 'Delete?' });
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Cancel' }));
    await expect(first).resolves.toBe(false);

    let second;
    act(() => {
      second = confirm({ title: 'Delete again?' });
    });
    await screen.findByRole('alertdialog');
    await userEvent.keyboard('{Escape}');
    await expect(second).resolves.toBe(false);
  });

  it('cancels the previous request when a new one opens', async () => {
    render(<ConfirmHost />);
    let first;
    act(() => {
      first = confirm({ title: 'One' });
      confirm({ title: 'Two' });
    });
    await expect(first).resolves.toBe(false);
    expect(await screen.findByRole('alertdialog', { name: 'Two' })).toBeInTheDocument();
  });
});
