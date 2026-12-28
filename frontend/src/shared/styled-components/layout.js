import { NavLink } from 'react-router';
import styled from 'styled-components';
import { fadeIn, fadeSlideUp } from './animations';

export const Shell = styled.div`
  display: grid;
  grid-template-columns: 268px minmax(0, 1fr);
  min-height: 100vh;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Sidebar = styled.aside`
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 28px 18px 20px;
  color: var(--color-on-deep);
  background-color: var(--color-deep);
  background-image:
    linear-gradient(rgba(232, 241, 239, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232, 241, 239, 0.045) 1px, transparent 1px),
    linear-gradient(180deg, var(--color-deep) 0%, var(--color-deep-strong) 100%);
  background-size:
    24px 24px,
    24px 24px,
    100% 100%;

  @media (max-width: 960px) {
    position: sticky;
    z-index: 10;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    height: auto;
    padding: 12px 16px;
  }
`;

export const Brand = styled.div`
  padding: 0 10px 28px;
  animation: ${fadeIn} var(--duration-slow) var(--ease-out) both;

  @media (max-width: 960px) {
    padding: 0;
  }
`;

export const BrandMark = styled.span`
  display: block;
  font-family: var(--font-display);
  font-size: 34px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;

  @media (max-width: 960px) {
    font-size: 22px;
  }
`;

export const BrandCaption = styled.span`
  display: block;
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.35;
  color: var(--color-on-deep-muted);

  @media (max-width: 960px) {
    display: none;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;

  @media (max-width: 960px) {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }
`;

export const NavItem = styled(NavLink)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-on-deep-muted);
  text-decoration: none;
  white-space: nowrap;
  border-radius: var(--radius-sm);
  animation: ${fadeSlideUp} var(--duration-slow) var(--ease-out) both;
  animation-delay: ${({ $index }) => 80 + $index * 40}ms;
  transition:
    color var(--duration-base) var(--ease-out),
    background-color var(--duration-base) var(--ease-out);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8px;
    bottom: 8px;
    width: 3px;
    border-radius: 2px;
    background: var(--color-accent);
    transform: scaleY(0);
    transition: transform var(--duration-base) var(--ease-out);
  }

  &:hover {
    color: var(--color-on-deep);
    background: rgba(232, 241, 239, 0.06);
  }

  &.active {
    color: #fff;
    background: rgba(232, 241, 239, 0.1);
  }

  &.active::before {
    transform: scaleY(1);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: -2px;
  }

  @media (max-width: 960px) {
    &::before {
      left: 12px;
      right: 12px;
      top: auto;
      bottom: 2px;
      width: auto;
      height: 2px;
      transform: scaleX(0);
    }

    &.active::before {
      transform: scaleX(1);
    }
  }
`;

export const NavIndex = styled.span`
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-accent);
  opacity: 0.8;

  @media (max-width: 960px) {
    display: none;
  }
`;

export const UserBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
  padding: 14px 12px 4px;
  border-top: 1px solid rgba(232, 241, 239, 0.12);

  @media (max-width: 960px) {
    flex-direction: row;
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
  }
`;

export const UserName = styled.span`
  display: block;
  font-size: 14px;
  font-weight: 600;

  @media (max-width: 960px) {
    display: none;
  }
`;

export const UserRole = styled.span`
  display: block;
  font-size: 12px;
  color: var(--color-on-deep-muted);

  @media (max-width: 960px) {
    display: none;
  }
`;

export const LogoutButton = styled.button`
  align-self: flex-start;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-on-deep);
  background: transparent;
  border: 1px solid rgba(232, 241, 239, 0.25);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  &:hover {
    background: rgba(232, 241, 239, 0.08);
    border-color: var(--color-accent);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
`;

export const Main = styled.main`
  min-width: 0;
  padding: 36px 40px 56px;

  @media (max-width: 640px) {
    padding: 20px 16px 40px;
  }
`;

export const PageFrame = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  animation: ${fadeSlideUp} var(--duration-slow) var(--ease-out) both;
`;

export const FullScreenCenter = styled.div`
  display: grid;
  place-items: center;
  min-height: 100vh;
  font-family: var(--font-display);
  font-size: 18px;
  color: var(--color-primary);
  animation: ${fadeIn} var(--duration-slow) var(--ease-out) both;
`;
