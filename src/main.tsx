import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { createAppStore } from '@/app/store';
import { createMockApi } from '@/core/api/mockApi';
import './styles.css';

// Composition root: the only place that chooses the concrete API implementation.
const store = createAppStore(createMockApi({ latency: 600 }));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
