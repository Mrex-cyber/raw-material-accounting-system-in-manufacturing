import { useEffect, useState } from 'react';

const VISIBLE_MS = 4200;
const LEAVE_MS = 280;

export function useNotice() {
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!notice || notice.tone !== 'success') {
      return undefined;
    }
    const leaveTimer = setTimeout(
      () =>
        setNotice((current) =>
          current?.id === notice.id ? { ...current, isLeaving: true } : current,
        ),
      VISIBLE_MS,
    );
    const removeTimer = setTimeout(
      () => setNotice((current) => (current?.id === notice.id ? null : current)),
      VISIBLE_MS + LEAVE_MS,
    );
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(removeTimer);
    };
  }, [notice?.id]);

  const show = (tone, text) => setNotice({ id: Date.now(), tone, text, isLeaving: false });

  return {
    notice,
    showSuccess: (text) => show('success', text),
    showError: (text) => show('error', text),
    clear: () => setNotice(null),
  };
}
