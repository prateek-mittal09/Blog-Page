import { useEffect, useState } from 'react';
import { fetchBlog } from '../api/blog';
import type { BlogViewModel } from '../types/blog';

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: BlogViewModel };

export function useBlog(itemId: number | string) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    fetchBlog(itemId, controller.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Something went wrong.';
        setState({ status: 'error', message });
      });

    return () => controller.abort();
  }, [itemId]);

  return state;
}
