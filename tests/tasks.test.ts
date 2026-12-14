import { ApiError } from '@/core/api/types';
import { createTask, fetchTasks, moveTask, removeTask } from '@/features/projects';
import { makeStore } from './helpers';

describe('tasks state (async lifecycle)', () => {
  it('moves idle -> loading -> succeeded on fetch', async () => {
    const store = makeStore();
    expect(store.getState().tasks.status).toBe('idle');
    const p = store.dispatch(fetchTasks());
    expect(store.getState().tasks.status).toBe('loading');
    await p;
    expect(store.getState().tasks.status).toBe('succeeded');
    expect(store.getState().tasks.ids.length).toBe(10);
  });

  it('stores the error message when the API fails', async () => {
    const store = makeStore({ getTasks: () => Promise.reject(new ApiError('boom', 500)) });
    await store.dispatch(fetchTasks());
    expect(store.getState().tasks.status).toBe('failed');
    expect(store.getState().tasks.error).toBe('boom');
  });

  it('creates and deletes tasks', async () => {
    const store = makeStore();
    await store.dispatch(fetchTasks());
    await store.dispatch(createTask({ title: 'New', projectId: 'p1', priority: 'low' }));
    expect(store.getState().tasks.ids.length).toBe(11);
    await store.dispatch(removeTask('t1'));
    expect(store.getState().tasks.ids.length).toBe(10);
  });

  it('updates optimistically and rolls back on failure', async () => {
    const store = makeStore({ updateTaskStatus: () => Promise.reject(new ApiError('nope', 500)) });
    await store.dispatch(fetchTasks());
    const before = store.getState().tasks.entities['t3']!.status;
    const p = store.dispatch(moveTask({ id: 't3', status: 'done' }));
    expect(store.getState().tasks.entities['t3']!.status).toBe('done'); // optimistic
    await p;
    expect(store.getState().tasks.entities['t3']!.status).toBe(before); // rolled back
  });
});
