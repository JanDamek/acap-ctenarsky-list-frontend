import { useCallback, useEffect, useState } from "react";

export function useAsync(loader) {
  const [state, setState] = useState({ status: "pending", data: null, error: null });
  const reload = useCallback(() => {
    setState((s) => ({ ...s, status: "pending" }));
    loader().then(
      (data) => setState({ status: "ready", data, error: null }),
      (error) => setState({ status: "error", data: null, error }),
    );
  }, [loader]);
  useEffect(reload, [reload]);
  return { ...state, reload };
}
