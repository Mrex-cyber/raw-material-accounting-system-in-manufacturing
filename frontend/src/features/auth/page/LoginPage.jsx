import { Navigate, useLocation } from 'react-router';
import { getHomePath } from '../../../shared/utils/roles';
import { LoginForm } from '../components/LoginForm';
import {
  FormSide,
  Headline,
  Hero,
  HeroLead,
  ScanLine,
  Screen,
  Wordmark,
  WordmarkCaption,
} from '../styled-components';
import { useAuth } from '../utils';

export function LoginPage() {
  const { user, isReady } = useAuth();
  const location = useLocation();

  if (isReady && user) {
    return <Navigate to={location.state?.from ?? getHomePath(user)} replace />;
  }

  return (
    <Screen>
      <Hero>
        <ScanLine />
        <Wordmark>RMAS</Wordmark>
        <WordmarkCaption>Raw Material Accounting System</WordmarkCaption>
        <Headline>Сировина під контролем — від складу до цеху.</Headline>
        <HeroLead>
          Надходження, списання під виробничі партії, залишки та звіти в одній системі.
        </HeroLead>
      </Hero>
      <FormSide>
        <LoginForm />
      </FormSide>
    </Screen>
  );
}
