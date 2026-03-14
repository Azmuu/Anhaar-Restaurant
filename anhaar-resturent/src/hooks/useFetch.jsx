import { useState, useEffect, useCallback } from 'react';

export function useFetch(fn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    if (typeof fn !== 'function') return;
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fn, ...deps]);

  useEffect(() => {
    refetch().catch(() => {});
  }, [refetch]);

  return { data, loading, error, refetch };
}
