export const fieldUpdater = (setForm) => (key) => (event) => {
  const { value } = event.target;
  setForm((form) => ({ ...form, [key]: value }));
};

export const findById = (items, id) => items?.find((item) => String(item.id) === String(id));
