import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { Button, ButtonRow, Form, Input } from '../../../shared/styled-components';
import { fieldUpdater } from '../../../shared/utils/forms';
import { toWarehouseForm } from '../utils';

export function WarehouseForm({ warehouse, isSubmitting, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => toWarehouseForm(warehouse));
  const update = fieldUpdater(setForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField label="Назва складу">
        <Input value={form.name} onChange={update('name')} required />
      </FormField>
      <FormField label="Розташування">
        <Input value={form.location} onChange={update('location')} />
      </FormField>
      <ButtonRow>
        <Button type="submit" disabled={isSubmitting}>
          {warehouse ? 'Зберегти зміни' : 'Додати склад'}
        </Button>
        {warehouse && (
          <Button type="button" $variant="ghost" onClick={onCancel}>
            Скасувати
          </Button>
        )}
      </ButtonRow>
    </Form>
  );
}
