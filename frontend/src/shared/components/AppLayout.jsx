import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useAuth } from '../../features/auth/utils';
import {
  Brand,
  BrandCaption,
  BrandMark,
  LogoutButton,
  Main,
  Nav,
  NavIndex,
  NavItem,
  PageFrame,
  Shell,
  Sidebar,
  UserBox,
  UserName,
  UserRole,
} from '../styled-components/layout';
import { getNavItems, ROLE_LABELS } from '../utils/roles';

export function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <Shell>
      <Sidebar>
        <Brand>
          <BrandMark>RMAS</BrandMark>
          <BrandCaption>Облік сировини на виробництві</BrandCaption>
        </Brand>
        <Nav aria-label="Основна навігація">
          {getNavItems(user).map((item, index) => (
            <NavItem key={item.path} to={item.path} $index={index}>
              <NavIndex>{String(index + 1).padStart(2, '0')}</NavIndex>
              {item.label}
            </NavItem>
          ))}
        </Nav>
        <UserBox>
          <div>
            <UserName>{user.fullName}</UserName>
            <UserRole>{ROLE_LABELS[user.role]}</UserRole>
          </div>
          <LogoutButton type="button" onClick={logout}>
            Вийти
          </LogoutButton>
        </UserBox>
      </Sidebar>
      <Main>
        <PageFrame key={location.pathname}>
          <Outlet />
        </PageFrame>
      </Main>
    </Shell>
  );
}
