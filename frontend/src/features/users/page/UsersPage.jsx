import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Split, Stack } from '../../../shared/styled-components';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import { useAuth } from '../../auth/utils';
import { fetchUsers, updateUser } from '../apiService';
import { UserForm } from '../components/UserForm';
import { UsersTable } from '../components/UsersTable';

export function UsersPage() {
  const { user } = useAuth();
  const users = useAsyncData(fetchUsers);
  const [pendingId, setPendingId] = useState(null);
  const { notice, showSuccess, showError } = useNotice();

  const handleUpdate = async (target, patch) => {
    setPendingId(target.id);
    try {
      const updated = await updateUser(target.id, patch);
      showSuccess(`Дані користувача ${updated.fullName} оновлено`);
      users.reload();
    } catch (error) {
      showError(error.message);
    } finally {
      setPendingId(null);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="FR-05 · NFR-01"
        title="Користувачі та ролі"
        lead="Облікові записи працівників і розмежування доступу за ролями."
      />
      <Split>
        <Panel>
          <PanelHeader>
            <PanelTitle>Новий користувач</PanelTitle>
          </PanelHeader>
          <UserForm onCreated={users.reload} />
        </Panel>
        <Panel $delay={80}>
          <PanelHeader>
            <PanelTitle>Облікові записи</PanelTitle>
          </PanelHeader>
          <Stack $gap={12}>
            <StatusNotice
              notice={users.error ? { id: users.error, tone: 'error', text: users.error } : notice}
            />
            <UsersTable
              rows={users.data}
              isLoading={users.isLoading}
              currentUserId={user.id}
              pendingId={pendingId}
              onUpdate={handleUpdate}
            />
          </Stack>
        </Panel>
      </Split>
    </>
  );
}
