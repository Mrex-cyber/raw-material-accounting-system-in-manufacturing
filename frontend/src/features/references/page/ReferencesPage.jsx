import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Tabs } from '../../../shared/components/Tabs';
import { MaterialsSection } from '../components/MaterialsSection';
import { WarehousesSection } from '../components/WarehousesSection';
import { REFERENCE_TABS } from '../utils';

export function ReferencesPage() {
  const [tab, setTab] = useState('materials');

  return (
    <>
      <PageHeader
        eyebrow="FR-05 · Адміністрування"
        title="Довідники"
        lead="Матеріали з мінімальними залишками й цінами та склади підприємства."
      />
      <Tabs label="Довідник" tabs={REFERENCE_TABS} activeId={tab} onChange={setTab} />
      {tab === 'materials' ? (
        <MaterialsSection key="materials" />
      ) : (
        <WarehousesSection key="warehouses" />
      )}
    </>
  );
}
