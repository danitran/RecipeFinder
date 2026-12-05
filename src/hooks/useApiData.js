import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Custom hook for any API call.
 *
 * const { data, loading, error, refetch } = useApiData(() => getMealById(id), [id]);
 *
 * - Runs fetchFn when the screen opens and whenever a value in deps changes.
 * - refetch() runs it again (used by Retry buttons and pull-to-refresh).
 */
export default function useApiData(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Prevents updating state after the screen has closed
  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      if (isMounted.current) setData(result);
    } catch (err) {
      if (isMounted.current) setError(err.message || 'Something went wrong.');
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
