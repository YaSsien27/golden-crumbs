import { useCallback, useEffect, useState } from "react";

// Runs `load` (a function that returns a promise) and gives back
// { data, loading, error, reload }.
// - Pass a function defined outside the component, or wrap it in useCallback,
//   so it only re-runs when its inputs change.
// - reload() runs it again (e.g. after saving). The previous data stays on
//   screen while reloading, so lists don't flash.
export function useAsyncData(load) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({ load: null, version: -1, data: null, error: null });

  useEffect(() => {
    let active = true;
    load()
      .then((data) => active && setResult({ load, version, data, error: null }))
      .catch((error) => active && setResult({ load, version, data: null, error }));
    return () => {
      active = false;
    };
  }, [load, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);
  const loading = result.load !== load || result.version !== version;

  return { data: result.data, error: loading ? null : result.error, loading, reload };
}
