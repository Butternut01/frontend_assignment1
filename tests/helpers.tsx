import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '@/app/store';
import { createMockApi } from '@/core/api/mockApi';
import type { ApiClient } from '@/core/api/types';

export function makeStore(overrides: Partial<ApiClient> = {}) {
  const api = { ...createMockApi({ latency: 0 }), ...overrides };
  return createAppStore(api);
}

export function renderWithProviders(ui: ReactElement, store = makeStore(), route = '/') {
  return { store, ...render(<Provider store={store}><MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter></Provider>) };
}
