import { useRef, useState } from 'react';
import { useNotice } from '../../../shared/utils/useNotice';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useReferenceEditor({ create, update, remove, onChanged, describe }) {
  const formRef = useRef(null);
  const [editing, setEditing] = useState(null);
  const [formVersion, setFormVersion] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingId, setPendingId] = useState(null);
  const { notice, showSuccess, showError } = useNotice();

  const resetForm = () => {
    setEditing(null);
    setFormVersion((version) => version + 1);
  };

  const submit = async (payload) => {
    setIsSubmitting(true);
    try {
      const saved = editing ? await update(editing.id, payload) : await create(payload);
      showSuccess(`${describe(saved)} ${editing ? 'оновлено' : 'додано'}`);
      resetForm();
      onChanged();
    } catch (error) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditing = (item) => {
    setEditing(item);
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'nearest',
    });
  };

  const removeItem = async (item) => {
    if (!window.confirm(`Видалити: ${describe(item)}?`)) {
      return;
    }
    setPendingId(item.id);
    try {
      await remove(item.id);
      showSuccess(`${describe(item)} видалено`);
      if (editing?.id === item.id) {
        resetForm();
      }
      onChanged();
    } catch (error) {
      showError(error.message);
    } finally {
      setPendingId(null);
    }
  };

  return {
    formRef,
    editing,
    formKey: `${editing?.id ?? 'new'}-${formVersion}`,
    isSubmitting,
    pendingId,
    notice,
    startEditing,
    cancelEditing: resetForm,
    submit,
    removeItem,
  };
}
