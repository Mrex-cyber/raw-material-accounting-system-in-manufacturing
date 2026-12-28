import { Field, FieldHint, FieldLabel } from '../styled-components';

export function FormField({ label, hint, hintTone, children }) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      {children}
      {hint && <FieldHint $tone={hintTone}>{hint}</FieldHint>}
    </Field>
  );
}
