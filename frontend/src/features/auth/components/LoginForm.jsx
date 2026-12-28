import { useState } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Button, Form, Input, Select } from '../../../shared/styled-components';
import { ROLE_LABELS } from '../../../shared/utils/roles';
import { useNotice } from '../../../shared/utils/useNotice';
import { Divider, FormCard, FormLead, FormTitle } from '../styled-components';
import { DEMO_ACCOUNTS, DEMO_PASSWORD, useAuth } from '../utils';

export function LoginForm() {
  const { signIn } = useAuth();
  const { notice, showError, clear } = useNotice();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update = (key) => (event) => setCredentials({ ...credentials, [key]: event.target.value });

  const applyDemo = (event) => {
    if (event.target.value) {
      setCredentials({ email: event.target.value, password: DEMO_PASSWORD });
      clear();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    clear();
    try {
      await signIn(credentials);
    } catch (error) {
      showError(error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <FormCard>
      <FormTitle>Вхід до системи</FormTitle>
      <FormLead>Використайте робочий обліковий запис або демо-роль.</FormLead>
      <Form onSubmit={handleSubmit}>
        <FormField label="Демо-роль">
          <Select value="" onChange={applyDemo}>
            <option value="">Оберіть роль для швидкого входу</option>
            {DEMO_ACCOUNTS.map((account) => (
              <option key={account.email} value={account.email}>
                {ROLE_LABELS[account.role]}
              </option>
            ))}
          </Select>
        </FormField>
        <Divider />
        <FormField label="Email">
          <Input
            type="email"
            autoComplete="username"
            value={credentials.email}
            onChange={update('email')}
            required
          />
        </FormField>
        <FormField label="Пароль">
          <Input
            type="password"
            autoComplete="current-password"
            value={credentials.password}
            onChange={update('password')}
            required
          />
        </FormField>
        <StatusNotice notice={notice} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Вхід…' : 'Увійти'}
        </Button>
      </Form>
    </FormCard>
  );
}
