import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AuthProvider } from '../features/auth/components/AuthProvider';
import { useAuth } from '../features/auth/utils';
import { LoginPage } from '../features/auth/page/LoginPage';
import { AppLayout } from '../shared/components/AppLayout';
import { ProtectedRoute } from '../shared/components/ProtectedRoute';
import { getHomePath, PAGE_ACCESS } from '../shared/utils/roles';
import { APP_ROUTES } from './routes';
import { GlobalStyle } from './styled-components/GlobalStyle';

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={getHomePath(user)} replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <GlobalStyle />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<HomeRedirect />} />
              {APP_ROUTES.map(({ path, access, Page }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <ProtectedRoute roles={PAGE_ACCESS[access]}>
                      <Page />
                    </ProtectedRoute>
                  }
                />
              ))}
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
