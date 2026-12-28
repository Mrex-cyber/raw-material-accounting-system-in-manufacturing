import styled from 'styled-components';
import { fadeIn } from '../../../shared/styled-components/animations';

export const TotalsBar = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  margin: 16px 0 0;
  padding-top: 14px;
  border-top: 1px solid var(--color-line-strong);
  animation: ${fadeIn} var(--duration-slow) var(--ease-out) both;
`;

export const TotalsItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
`;

export const TotalsLabel = styled.dt`
  font-size: 13px;
  color: var(--color-ink-soft);
`;

export const TotalsValue = styled.dd`
  margin: 0;
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 500;
  color: ${({ $tone }) => ($tone === 'danger' ? 'var(--color-danger)' : 'var(--color-ink)')};
`;
