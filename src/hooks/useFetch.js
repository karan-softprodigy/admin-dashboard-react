import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Executes an async function and exposes status/data/error, re-running when
 * `deps` changes. A request-id ref prevents an older, slower response from
 * clobbering a newer one (relevant here since filters trigger rapid re-fetches).
 */
export function useFetch(asyncFn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, status: 'idle' });
  const requestId = useRef(0);

  const run = useCallback(() => {
    const currentRequestId = ++requestId.current;
    setState((prev) => ({ ...prev, status: 'loading', error: null }));

    asyncFn()
      .then((data) => {
        if (currentRequestId === requestId.current) {
          setState({ data, error: null, status: 'success' });
        }
      })
      .catch((error) => {
        if (currentRequestId === requestId.current) {
          setState({ data: null, error, status: 'error' });
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { ...state, refetch: run };
}
