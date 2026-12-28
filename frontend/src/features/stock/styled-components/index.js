import styled from 'styled-components';
import { Panel } from '../../../shared/styled-components';
import { rowIn } from '../../../shared/styled-components/animations';

export const AlertPanel = styled(Panel)`
  border-left: 4px solid var(--color-accent);
  background: linear-gradient(90deg, var(--color-accent-soft) 0%, var(--color-surface) 70%);
`;

export const TablesGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 1200px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ShortageList = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px 24px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const ShortageItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: ${rowIn} var(--duration-base) var(--ease-out) both;
  animation-delay: ${({ $index }) => 120 + $index * 60}ms;
`;

export const ShortageName = styled.span`
  font-weight: 600;
`;

export const ShortageValue = styled.span`
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-danger);
`;
