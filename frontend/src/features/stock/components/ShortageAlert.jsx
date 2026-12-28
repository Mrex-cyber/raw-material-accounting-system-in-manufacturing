import { PanelHeader, PanelTitle } from '../../../shared/styled-components';
import { formatQuantity } from '../../../shared/utils/format';
import {
  AlertPanel,
  ShortageItem,
  ShortageList,
  ShortageName,
  ShortageValue,
} from '../styled-components';

export function ShortageAlert({ items }) {
  if (!items?.length) {
    return null;
  }

  return (
    <AlertPanel>
      <PanelHeader>
        <PanelTitle>Нижче мінімального залишку: {items.length}</PanelTitle>
      </PanelHeader>
      <ShortageList>
        {items.map((item, index) => (
          <ShortageItem key={item.materialId} $index={index}>
            <ShortageName>{item.name}</ShortageName>
            <ShortageValue>
              бракує {formatQuantity(item.shortage, item.unit)} · є{' '}
              {formatQuantity(item.balance, item.unit)} з {formatQuantity(item.minStock, item.unit)}
            </ShortageValue>
          </ShortageItem>
        ))}
      </ShortageList>
    </AlertPanel>
  );
}
