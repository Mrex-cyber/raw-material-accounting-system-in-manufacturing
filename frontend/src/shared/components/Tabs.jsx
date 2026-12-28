import { startTransition } from 'react';
import { TabButton, TabIndicator, TabList } from '../styled-components';

export function Tabs({ tabs, activeId, onChange, label }) {
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeId),
  );

  return (
    <TabList role="tablist" aria-label={label} $count={tabs.length}>
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === activeId}
          $isActive={tab.id === activeId}
          onClick={() => startTransition(() => onChange(tab.id))}
        >
          {tab.label}
        </TabButton>
      ))}
      <TabIndicator $count={tabs.length} $index={activeIndex} />
    </TabList>
  );
}
