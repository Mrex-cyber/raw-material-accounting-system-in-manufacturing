import { useEffect, useEffectEvent, useState } from 'react';

export function useAsyncData(loader, deps = []) {
  const [state, setState] = useState({ data: null, error: '', isLoading: true });
  const [version, setVersion] = useState(0);
  const runLoader = useEffectEvent(() => loader());

  useEffect(() => {
    let isCurrent = true;
    setState((previous) => ({ ...previous, isLoading: true, error: '' }));

    runLoader().then(
      (data) => {
        if (isCurrent) {
          setState({ data, error: '', isLoading: false });
        }
      },
      (error) => {
        if (isCurrent) {
          setState((previous) => ({ ...previous, error: error.message, isLoading: false }));
        }
      },
    );

    return () => {
      isCurrent = false;
    };
  }, [version, ...deps]);

  return { ...state, reload: () => setVersion((value) => value + 1) };
}
