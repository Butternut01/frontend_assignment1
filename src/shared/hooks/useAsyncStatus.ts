import type { RequestStatus } from '@/core/types';

/** Reusable hook: derives UI flags from a slice's request status. */
export function useAsyncStatus(status: RequestStatus) {
  return {
    isIdle: status === 'idle',
    isLoading: status === 'loading',
    isSuccess: status === 'succeeded',
    isError: status === 'failed',
  };
}
