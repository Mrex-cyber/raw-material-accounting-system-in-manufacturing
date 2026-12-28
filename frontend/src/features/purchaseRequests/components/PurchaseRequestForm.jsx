import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, FieldRow, Form, Input, Select, Textarea } from '../../../shared/styled-components';
import { todayIso } from '../../../shared/utils/format';
import { fieldUpdater } from '../../../shared/utils/forms';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import { createPurchaseRequest, fetchMaterials, fetchStock } from '../apiService';
import { createInitialRequest, getShortageHint, toRequestPayload } from '../utils';

const loadLookups = () => Promise.all([fetchMaterials(), fetchStock()]);

export function PurchaseRequestForm({ onCreated }) {
  const lookups = useAsyncData(loadLookups);
  const [materials, stock] = lookups.data ?? [[], { totals: [] }];
  const [form, setForm] = useState(createInitialRequest);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notice, showSuccess, showError } = useNotice();
  const update = fieldUpdater(setForm);
  const shortageHint = getShortageHint(stock.totals, form.materialId);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const request = await createPurchaseRequest(toRequestPayload(form));
      showSuccess(`Заявку на «${request.materialName}» створено`);
      setForm(createInitialRequest());
      onCreated();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField label="Матеріал" hint={shortageHint?.text} hintTone={shortageHint?.tone}>
        <Select value={form.materialId} onChange={update('materialId')} required>
          <option value="">Оберіть матеріал</option>
          {materials.map((item) => (
            <option key={item.id} value={item.id}>
              {item.code} — {item.name}
            </option>
          ))}
        </Select>
      </FormField>
      <FieldRow>
        <FormField label="Кількість">
          <Input
            inputMode="decimal"
            value={form.quantity}
            onChange={update('quantity')}
            placeholder="0"
            required
          />
        </FormField>
        <FormField label="Потрібно до">
          <Input
            type="date"
            value={form.neededBy}
            min={todayIso()}
            onChange={update('neededBy')}
            required
          />
        </FormField>
      </FieldRow>
      <FormField label="Примітка">
        <Textarea value={form.note} onChange={update('note')} />
      </FormField>
      <StatusNotice
        notice={lookups.error ? { id: 'lookups', tone: 'error', text: lookups.error } : notice}
      />
      <Button type="submit" disabled={isSubmitting || (lookups.isLoading && !lookups.data)}>
        {isSubmitting ? 'Створення…' : 'Створити заявку'}
      </Button>
    </Form>
  );
}
