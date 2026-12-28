import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { Button, ButtonRow, FieldRow, Form, Input } from '../../../shared/styled-components';
import { fieldUpdater } from '../../../shared/utils/forms';
import { toMaterialForm, toMaterialPayload } from '../utils';

export function MaterialForm({ material, isSubmitting, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => toMaterialForm(material));
  const update = fieldUpdater(setForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(toMaterialPayload(form));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FieldRow>
        <FormField label="Код">
          <Input value={form.code} onChange={update('code')} required />
        </FormField>
        <FormField label="Одиниця">
          <Input value={form.unit} onChange={update('unit')} required />
        </FormField>
      </FieldRow>
      <FormField label="Назва">
        <Input value={form.name} onChange={update('name')} required />
      </FormField>
      <FieldRow>
        <FormField label="Мінімальний залишок">
          <Input inputMode="decimal" value={form.minStock} onChange={update('minStock')} />
        </FormField>
        <FormField label="Ціна за од., грн">
          <Input inputMode="decimal" value={form.unitPrice} onChange={update('unitPrice')} />
        </FormField>
      </FieldRow>
      <ButtonRow>
        <Button type="submit" disabled={isSubmitting}>
          {material ? 'Зберегти зміни' : 'Додати матеріал'}
        </Button>
        {material && (
          <Button type="button" $variant="ghost" onClick={onCancel}>
            Скасувати
          </Button>
        )}
      </ButtonRow>
    </Form>
  );
}
