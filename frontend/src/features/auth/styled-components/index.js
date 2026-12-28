import styled from 'styled-components';
import { fadeIn, fadeSlideUp, scan } from '../../../shared/styled-components/animations';

export const Screen = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(360px, 0.75fr);
  min-height: 100vh;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Hero = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 56px 64px;
  overflow: hidden;
  color: var(--color-on-deep);
  background-color: var(--color-deep);
  background-image:
    linear-gradient(rgba(232, 241, 239, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232, 241, 239, 0.06) 1px, transparent 1px),
    linear-gradient(rgba(232, 241, 239, 0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232, 241, 239, 0.025) 1px, transparent 1px),
    radial-gradient(ellipse 70% 60% at 85% 15%, rgba(240, 162, 2, 0.22), transparent 60%),
    linear-gradient(160deg, #0f4a51 0%, var(--color-deep) 45%, var(--color-deep-strong) 100%);
  background-size:
    96px 96px,
    96px 96px,
    24px 24px,
    24px 24px,
    100% 100%,
    100% 100%;

  @media (max-width: 900px) {
    min-height: 46vh;
    padding: 40px 24px;
  }
`;

export const ScanLine = styled.span`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-accent), transparent);
  animation: ${scan} 7s var(--ease-in-out) infinite;
  pointer-events: none;
`;

export const Wordmark = styled.h1`
  position: relative;
  font-family: var(--font-display);
  font-size: clamp(72px, 13vw, 184px);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.02em;
  animation: ${fadeSlideUp} 800ms var(--ease-out) both;
`;

export const WordmarkCaption = styled.p`
  position: relative;
  margin-top: 18px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
  animation: ${fadeSlideUp} 800ms var(--ease-out) 120ms both;
`;

export const Headline = styled.p`
  position: relative;
  max-width: 24ch;
  margin-top: 36px;
  font-family: var(--font-display);
  font-size: clamp(20px, 2.2vw, 28px);
  font-weight: 500;
  line-height: 1.25;
  animation: ${fadeSlideUp} 800ms var(--ease-out) 220ms both;
`;

export const HeroLead = styled.p`
  position: relative;
  max-width: 46ch;
  margin-top: 14px;
  color: var(--color-on-deep-muted);
  animation: ${fadeSlideUp} 800ms var(--ease-out) 320ms both;
`;

export const FormSide = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  animation: ${fadeIn} 700ms var(--ease-out) 200ms both;

  @media (max-width: 900px) {
    padding: 32px 16px 48px;
  }
`;

export const FormCard = styled.div`
  width: 100%;
  max-width: 380px;
  padding: 32px 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-panel);
  animation: ${fadeSlideUp} 700ms var(--ease-out) 260ms both;
`;

export const FormTitle = styled.h2`
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 500;
`;

export const FormLead = styled.p`
  margin: 6px 0 24px;
  font-size: 14px;
  color: var(--color-ink-soft);
`;

export const Divider = styled.div`
  height: 1px;
  margin: 6px 0;
  background: var(--color-line);
`;
