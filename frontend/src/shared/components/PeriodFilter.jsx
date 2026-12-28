import { startTransition } from 'react';
import { Input } from '../styled-components';
import { FormField } from './FormField';

export function PeriodFilter({ period, onChange }) {
  const update = (key) => (event) => {
    const value = event.target.value;
    if (value) {
      startTransition(() => onChange({ ...period, [key]: value }));
    }
  };

  return (
    <>
      <FormField label="Період з">
        <Input type="date" value={period.from} max={period.to} onChange={update('from')} />
      </FormField>
      <FormField label="по">
        <Input type="date" value={period.to} min={period.from} onChange={update('to')} />
      </FormField>
    </>
  );
}
