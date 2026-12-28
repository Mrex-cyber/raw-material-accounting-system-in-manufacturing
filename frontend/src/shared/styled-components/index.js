import styled, { css } from 'styled-components';
import { fadeSlideUp, noticeIn, noticeOut, rowIn, shimmer } from './animations';

export const PageHeaderRoot = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
`;

export const PageEyebrow = styled.span`
  display: block;
  margin-bottom: 6px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-primary);
`;

export const PageTitle = styled.h1`
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
`;

export const PageLead = styled.p`
  max-width: 62ch;
  margin-top: 6px;
  color: var(--color-ink-soft);
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = 20 }) => $gap}px;
`;

export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 380px) minmax(0, 1fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Panel = styled.section`
  min-width: 0;
  padding: 20px 24px 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-panel);
  animation: ${fadeSlideUp} var(--duration-slow) var(--ease-out) both;
  animation-delay: ${({ $delay = 0 }) => $delay}ms;

  @media (max-width: 640px) {
    padding: 16px;
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`;

export const PanelTitle = styled.h2`
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.01em;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const FieldRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const FieldLabel = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-ink-soft);
`;

export const FieldHint = styled.span`
  font-size: 12px;
  color: ${({ $tone }) => ($tone === 'danger' ? 'var(--color-danger)' : 'var(--color-muted)')};
  transition: color var(--duration-base) var(--ease-out);
`;

const controlStyles = css`
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  outline: none;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  &:hover {
    border-color: var(--color-primary);
  }

  &:focus-visible {
    border-color: var(--color-primary);
    box-shadow: var(--ring);
  }

  &:disabled {
    background: var(--color-surface-alt);
    color: var(--color-muted);
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  ${controlStyles}
`;

export const Select = styled.select`
  ${controlStyles}
  cursor: pointer;
`;

export const CompactSelect = styled(Select)`
  width: auto;
  min-width: 140px;
  min-height: 32px;
  padding: 4px 8px;
  font-size: 13px;
`;

export const Textarea = styled.textarea`
  ${controlStyles}
  min-height: 72px;
  resize: vertical;
`;

const buttonVariants = {
  primary: css`
    background: var(--color-primary);
    color: #fff;

    &:hover:not(:disabled) {
      background: var(--color-primary-strong);
    }
  `,
  accent: css`
    background: var(--color-accent);
    color: var(--color-ink);

    &:hover:not(:disabled) {
      background: var(--color-accent-strong);
    }
  `,
  ghost: css`
    background: transparent;
    border-color: var(--color-line-strong);
    color: var(--color-ink);

    &:hover:not(:disabled) {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
  `,
  danger: css`
    background: transparent;
    border-color: transparent;
    color: var(--color-danger);

    &:hover:not(:disabled) {
      background: var(--color-danger-soft);
    }
  `,
};

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${({ $size }) => ($size === 'sm' ? 32 : 40)}px;
  padding: 0 ${({ $size }) => ($size === 'sm' ? 12 : 18)}px;
  font-size: ${({ $size }) => ($size === 'sm' ? 13 : 14)}px;
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out),
    opacity var(--duration-base) var(--ease-out);

  ${({ $variant = 'primary' }) => buttonVariants[$variant]}

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.98);
  }

  &:focus-visible {
    outline: none;
    box-shadow: var(--ring);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: ${({ $align = 'flex-start' }) => $align};
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 16px;

  & > * {
    flex: 1 1 180px;
    max-width: 260px;
  }

  @media (max-width: 640px) {
    & > * {
      max-width: none;
    }
  }
`;

const badgeTones = {
  neutral: css`
    background: var(--color-surface-alt);
    color: var(--color-ink-soft);
  `,
  success: css`
    background: var(--color-success-soft);
    color: var(--color-success);
  `,
  warning: css`
    background: var(--color-accent-soft);
    color: #8a5a00;
  `,
  danger: css`
    background: var(--color-danger-soft);
    color: var(--color-danger);
  `,
  info: css`
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
  `,
};

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
  border-radius: 4px;
  transition:
    background-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);

  ${({ $tone = 'neutral' }) => badgeTones[$tone]}
`;

export const Notice = styled.div`
  padding: 12px 14px;
  font-size: 14px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  animation: ${({ $isLeaving }) => ($isLeaving ? noticeOut : noticeIn)} var(--duration-base)
    var(--ease-out) both;

  ${({ $tone }) =>
    $tone === 'success'
      ? css`
          background: var(--color-success-soft);
          border-color: rgba(45, 122, 76, 0.25);
          color: var(--color-success);
        `
      : css`
          background: var(--color-danger-soft);
          border-color: rgba(185, 58, 38, 0.25);
          color: var(--color-danger);
        `}
`;

export const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  opacity: ${({ $isBusy }) => ($isBusy ? 0.55 : 1)};
  transition: opacity var(--duration-base) var(--ease-out);
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

export const Th = styled.th`
  padding: 10px 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: ${({ $align = 'left' }) => $align};
  white-space: nowrap;
  color: var(--color-muted);
  border-bottom: 1px solid var(--color-line-strong);
`;

export const Td = styled.td`
  padding: 12px;
  text-align: ${({ $align = 'left' }) => $align};
  vertical-align: middle;
  border-bottom: 1px solid var(--color-line);

  ${({ $mono }) =>
    $mono &&
    css`
      font-family: var(--font-mono);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    `}
`;

export const Tr = styled.tr`
  animation: ${rowIn} var(--duration-base) var(--ease-out) both;
  animation-delay: ${({ $index = 0 }) => Math.min($index, 14) * 28}ms;
  transition: background-color var(--duration-fast) var(--ease-out);

  ${({ $tone }) =>
    $tone === 'danger' &&
    css`
      background: rgba(251, 226, 220, 0.45);
    `}

  &:hover {
    background: var(--color-surface-alt);
  }
`;

export const EmptyCell = styled.td`
  padding: 28px 12px;
  text-align: center;
  color: var(--color-muted);
  animation: ${rowIn} var(--duration-base) var(--ease-out) both;
`;

export const SkeletonLine = styled.div`
  height: 14px;
  margin: 14px 0;
  width: ${({ $width = 100 }) => $width}%;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    var(--color-surface-alt) 25%,
    var(--color-line) 50%,
    var(--color-surface-alt) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s var(--ease-in-out) infinite;
`;

export const Muted = styled.span`
  color: var(--color-muted);
  font-size: 13px;
`;

export const Strong = styled.span`
  font-weight: 600;
`;

export const CellStack = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const TabList = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
  width: min(100%, ${({ $count }) => $count * 200}px);
  margin-bottom: 20px;
  border-bottom: 1px solid var(--color-line-strong);
`;

export const TabButton = styled.button`
  padding: 10px 12px 12px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ $isActive }) => ($isActive ? 'var(--color-ink)' : 'var(--color-muted)')};
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: color var(--duration-base) var(--ease-out);

  &:hover {
    color: var(--color-ink);
  }

  &:focus-visible {
    outline: none;
    box-shadow: inset var(--ring);
    border-radius: var(--radius-sm);
  }
`;

export const TabIndicator = styled.span`
  position: absolute;
  left: 0;
  bottom: -1px;
  width: calc(100% / ${({ $count }) => $count});
  height: 3px;
  background: var(--color-accent);
  border-radius: 2px 2px 0 0;
  transform: translateX(${({ $index }) => $index * 100}%);
  transition: transform var(--duration-slow) var(--ease-out);
`;

export const InlineActions = styled.span`
  display: inline-flex;
  gap: 4px;
  justify-content: flex-end;
`;
