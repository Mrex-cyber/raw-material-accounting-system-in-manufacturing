import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, Form, Input, Select } from '../../../shared/styled-components';
import { fieldUpdater } from '../../../shared/utils/forms';
import { useNotice } from '../../../shared/utils/useNotice';
import { createUser } from '../apiService';
import { createInitialUser, ROLE_OPTIONS } from '../utils';

export function UserForm({ onCreated }) {
  const [form, setForm] = useState(createInitialUser);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notice, showSuccess, showError } = useNotice();
  const update = fieldUpdater(setForm);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const user = await createUser(form);
      showSuccess(`Користувача ${user.fullName} створено`);
      setForm(createInitialUser());
      onCreated();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField label="ПІБ">
        <Input value={form.fullName} onChange={update('fullName')} required />
      </FormField>
      <FormField label="Email">
        <Input type="email" value={form.email} onChange={update('email')} required />
      </FormField>
      <FormField label="Роль">
        <Select value={form.role} onChange={update('role')}>
          {ROLE_OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Пароль" hint="Щонайменше 8 символів">
        <Input
          type="password"
          autoComplete="new-password"
          minLength={8}
          value={form.password}
          onChange={update('password')}
          required
        />
      </FormField>
      <StatusNotice notice={notice} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Створення…' : 'Створити користувача'}
      </Button>
    </Form>
  );
}
