import { Notice } from '../styled-components';

export function StatusNotice({ notice }) {
  if (!notice) {
    return null;
  }

  return (
    <Notice
      key={notice.id}
      $tone={notice.tone}
      $isLeaving={notice.isLeaving}
      role={notice.tone === 'error' ? 'alert' : 'status'}
    >
      {notice.text}
    </Notice>
  );
}
