import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, Form, Input } from '../../../shared/styled-components';
import { fieldUpdater } from '../../../shared/utils/forms';
import { useNotice } from '../../../shared/utils/useNotice';
import { createBatch } from '../apiService';
import { createInitialBatch } from '../utils';

export function BatchForm({ onCreated }) {
  const [form, setForm] = useState(createInitialBatch);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notice, showSuccess, showError } = useNotice();
  const update = fieldUpdater(setForm);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const batch = await createBatch(form);
      showSuccess(`Партію ${batch.code} створено`);
      setForm(createInitialBatch());
      onCreated();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField label="Код партії" hint="Наприклад, PB-003">
        <Input value={form.code} onChange={update('code')} required />
      </FormField>
      <FormField label="Продукція">
        <Input value={form.product} onChange={update('product')} required />
      </FormField>
      <FormField label="Планова дата">
        <Input type="date" value={form.plannedDate} onChange={update('plannedDate')} required />
      </FormField>
      <StatusNotice notice={notice} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Створення…' : 'Створити партію'}
      </Button>
    </Form>
  );
}
