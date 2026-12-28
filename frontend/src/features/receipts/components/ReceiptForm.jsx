import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, FieldRow, Form, Input, Select, Textarea } from '../../../shared/styled-components';
import { formatQuantity, parseDecimal, todayIso } from '../../../shared/utils/format';
import { fieldUpdater, findById } from '../../../shared/utils/forms';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import { createReceipt, fetchMaterials, fetchWarehouses } from '../apiService';
import { createInitialReceipt, toReceiptPayload } from '../utils';

export function ReceiptForm({ onCreated }) {
  const lookups = useAsyncData(() => Promise.all([fetchMaterials(), fetchWarehouses()]));
  const [materials, warehouses] = lookups.data ?? [[], []];
  const [form, setForm] = useState(() => createInitialReceipt());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notice, showSuccess, showError } = useNotice();
  const update = fieldUpdater(setForm);
  const material = findById(materials, form.materialId);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await createReceipt(toReceiptPayload(form));
      showSuccess(
        `Надходження зареєстровано: ${material.name}, ${formatQuantity(parseDecimal(form.quantity), material.unit)}`,
      );
      setForm(createInitialReceipt(form));
      onCreated();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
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
      <FieldRow>
        <FormField label="Кількість" hint={material ? `Одиниця: ${material.unit}` : undefined}>
          <Input
            inputMode="decimal"
            value={form.quantity}
            onChange={update('quantity')}
            placeholder="0"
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
      <FieldRow>
        <FormField label="Партія постачання">
          <Input value={form.supplyBatch} onChange={update('supplyBatch')} required />
        </FormField>
        <FormField label="Постачальник">
          <Input value={form.supplier} onChange={update('supplier')} required />
        </FormField>
      </FieldRow>
      <FormField label="Примітка">
        <Textarea value={form.note} onChange={update('note')} />
      </FormField>
      <StatusNotice
        notice={lookups.error ? { id: 'lookups', tone: 'error', text: lookups.error } : notice}
      />
      <Button type="submit" disabled={isSubmitting || lookups.isLoading}>
        {isSubmitting ? 'Збереження…' : 'Зареєструвати надходження'}
      </Button>
    </Form>
  );
}
