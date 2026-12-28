import { daysAgoIso } from '../../../shared/utils/format';

export const BATCH_STATUS = {
  open: { label: 'Відкрита', tone: 'success', action: 'Закрити', next: 'closed' },
  closed: { label: 'Закрита', tone: 'neutral', action: 'Відкрити', next: 'open' },
};

export const createInitialBatch = () => ({ code: '', product: '', plannedDate: daysAgoIso(-7) });
