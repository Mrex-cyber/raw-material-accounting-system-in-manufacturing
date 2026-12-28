import { Button, InlineActions } from '../../../shared/styled-components';

export function RowActions({ isEditing, isPending, onEdit, onDelete }) {
  return (
    <InlineActions>
      <Button type="button" $size="sm" $variant="ghost" disabled={isEditing} onClick={onEdit}>
        {isEditing ? 'Редагується' : 'Змінити'}
      </Button>
      <Button type="button" $size="sm" $variant="danger" disabled={isPending} onClick={onDelete}>
        Видалити
      </Button>
    </InlineActions>
  );
}
