import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '@/app/App';
import { renderWithProviders, makeStore } from './helpers';
import { fetchTasks, moveTask } from '@/features/projects';
import { setNotificationsEnabled } from '@/features/settings/settingsSlice';

describe('cross-feature communication', () => {
  it('completing a task creates a notification (tasks -> notifications, no direct import)', async () => {
    const store = makeStore();
    await store.dispatch(fetchTasks());
    await store.dispatch(moveTask({ id: 't2', status: 'done' }));
    await waitFor(() => expect(store.getState().notifications.items[0]?.message).toContain('completed'));
  });

  it('respects the notifications setting', async () => {
    const store = makeStore();
    store.dispatch(setNotificationsEnabled(false));
    await store.dispatch(fetchTasks());
    await store.dispatch(moveTask({ id: 't2', status: 'done' }));
    expect(store.getState().notifications.items).toHaveLength(0);
  });
});

describe('app flow', () => {
  it('redirects to login, signs in, and shows the dashboard', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await screen.findByRole('button', { name: /sign in/i });
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    expect(await screen.findByText('Completion rate')).toBeInTheDocument();
  });

  it('shows an error for wrong credentials', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await screen.findByRole('button', { name: /sign in/i });
    await user.type(screen.getByLabelText(/password/i), 'wrong');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password');
  });
});
