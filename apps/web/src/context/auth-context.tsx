/* eslint-disable @typescript-eslint/no-empty-function */
import React, { createContext, useContext } from 'react';
import { deleteCookie, getCookie, setCookie } from './cookieUtils';
import { redirect } from 'next/navigation';

interface AuthContextType {
  userToken: UserToken | null;
  loginUser: (res: UserToken) => void;
  logoutUser: () => void;
}

interface UserToken {
  success: boolean;
  result: {
    accessToken: string;
    tokenType: string;
    userId: string;
    id: number;
    verificationRequired: boolean;
    otpSent: boolean;
    isBusinessAccount: boolean;
  };
}

const AuthContext = createContext<AuthContextType>({
  userToken: null,
  loginUser: () => {},
  logoutUser: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [userToken, setUserToken] = React.useState<UserToken | null>(null);

  // Load token from cookie only on client
  React.useEffect(() => {
    const stored = getCookie('UserToken');
    if (stored) {
      try {
        setUserToken(JSON.parse(stored));
      } catch {
        // Invalid cookie JSON → clear it
        deleteCookie('UserToken');
      }
    }
  }, []);

  const loginUser = (res: UserToken) => {
    if (res.success) {
      setCookie('UserToken', JSON.stringify(res)); // session cookie by default
      setUserToken(res);
      console.log('RES2', res);
      window.location.href = '/home';
    }
  };

  const logoutUser = () => {
    deleteCookie('UserToken');
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
