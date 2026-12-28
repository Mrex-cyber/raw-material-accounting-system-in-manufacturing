import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, FieldRow, Form, Input, Select, Textarea } from '../../../shared/styled-components';
import { formatQuantity, parseDecimal, todayIso } from '../../../shared/utils/format';
import { fieldUpdater, findById } from '../../../shared/utils/forms';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import {
  createIssue,
  fetchBatches,
  fetchMaterials,
  fetchStock,
  fetchWarehouses,
} from '../apiService';
import { createInitialIssue, getAvailable, getQuantityHint, toIssuePayload } from '../utils';

const loadLookups = () =>
  Promise.all([fetchMaterials(), fetchWarehouses(), fetchBatches(), fetchStock()]);

export function IssueForm({ onCreated }) {
  const lookups = useAsyncData(loadLookups);
  const [materials, warehouses, batches, stock] = lookups.data ?? [[], [], [], { rows: [] }];
  const [form, setForm] = useState(() => createInitialIssue());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notice, showSuccess, showError } = useNotice();
  const update = fieldUpdater(setForm);

  const material = findById(materials, form.materialId);
  const batch = findById(batches, form.productionBatchId);
  const openBatches = batches.filter((item) => item.status === 'open');
  const available = getAvailable(stock.rows, form.materialId, form.warehouseId);
  const quantityHint = getQuantityHint(available, form.quantity, material?.unit ?? '');
  const isOverLimit = quantityHint.tone === 'danger';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await createIssue(toIssuePayload(form));
      showSuccess(
        `Списано ${formatQuantity(parseDecimal(form.quantity), material.unit)} «${material.name}» на партію ${batch.code}`,
      );
      setForm(createInitialIssue(form));
      lookups.reload();
      onCreated();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField label="Виробнича партія">
        <Select value={form.productionBatchId} onChange={update('productionBatchId')} required>
          <option value="">Оберіть відкриту партію</option>
          {openBatches.map((item) => (
            <option key={item.id} value={item.id}>
              {item.code} — {item.product}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Склад">
        <Select value={form.warehouseId} onChange={update('warehouseId')} required>
          <option value="">Оберіть склад</option>
          {warehouses.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Матеріал">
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
        <FormField label="Кількість" hint={quantityHint.text} hintTone={quantityHint.tone}>
          <Input
            inputMode="decimal"
            value={form.quantity}
            onChange={update('quantity')}
            placeholder="0"
            aria-invalid={isOverLimit}
            required
          />
        </FormField>
        <FormField label="Дата">
          <Input
            type="date"
            value={form.movementDate}
            max={todayIso()}
            onChange={update('movementDate')}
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
      <Button
        type="submit"
        $variant="accent"
        disabled={isSubmitting || isOverLimit || (lookups.isLoading && !lookups.data)}
      >
        {isSubmitting ? 'Списання…' : 'Списати у виробництво'}
      </Button>
    </Form>
  );
}
