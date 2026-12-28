import { ROLE_LABELS } from '../../../shared/utils/roles';

export const ROLE_OPTIONS = Object.entries(ROLE_LABELS);

export const createInitialUser = () => ({
  email: '',
  fullName: '',
  role: 'warehouse',
  password: '',
});
