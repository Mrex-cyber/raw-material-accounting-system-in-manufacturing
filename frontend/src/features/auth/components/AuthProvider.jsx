import { useEffect, useEffectEvent, useState } from 'react';
import { setUnauthorizedHandler } from '../../../shared/apiService/httpClient';
import { clearToken, getToken, setToken } from '../../../shared/utils/tokenStorage';
import { fetchCurrentUser, login } from '../apiService';
import { AuthContext } from '../utils';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(() => !getToken());

  const logout = () => {
    clearToken();
    setUser(null);
  };

  const onUnauthorized = useEffectEvent(logout);

  useEffect(() => {
    setUnauthorizedHandler(() => onUnauthorized());
  }, []);

  useEffect(() => {
    if (!getToken()) {
      return undefined;
    }
    let isCurrent = true;

    fetchCurrentUser()
      .then((data) => {
        if (isCurrent) {
          setUser(data.user);
        }
      })
      .catch(() => clearToken())
      .finally(() => {
        if (isCurrent) {
          setIsReady(true);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const signIn = async (credentials) => {
    const data = await login(credentials);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  return <AuthContext value={{ user, isReady, signIn, logout }}>{children}</AuthContext>;
}
