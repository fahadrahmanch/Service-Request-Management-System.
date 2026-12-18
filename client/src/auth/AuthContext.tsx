// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
//   type ReactNode,
// } from 'react';
// import { flushSync } from 'react-dom';
// import { loginApi } from '../api/auth';
// import {
//   AUTH_UNAUTHORIZED_EVENT,
//   TOKEN_STORAGE_KEY,
//   USER_STORAGE_KEY,
// } from '../api/client';
// import type { AuthUser, LoginResponse } from '../types';

// interface AuthContextValue {
//   user: AuthUser | null;
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<LoginResponse>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// function isValidAuthUser(value: unknown): value is AuthUser {
//   if (!value || typeof value !== 'object') {
//     return false;
//   }

//   const candidate = value as Record<string, unknown>;
//   return (
//     typeof candidate.id === 'string' &&
//     typeof candidate.name === 'string' &&
//     typeof candidate.email === 'string' &&
//     (candidate.role === 'admin' || candidate.role === 'employee')
//   );
// }

// function readStoredAuth(): { token: string | null; user: AuthUser | null } {
//   const token = localStorage.getItem(TOKEN_STORAGE_KEY);
//   const rawUser = localStorage.getItem(USER_STORAGE_KEY);

//   if (!token || !rawUser) {
//     localStorage.removeItem(TOKEN_STORAGE_KEY);
//     localStorage.removeItem(USER_STORAGE_KEY);
//     return { token: null, user: null };
//   }

//   try {
//     const parsed: unknown = JSON.parse(rawUser);
//     if (isValidAuthUser(parsed)) {
//       return { token, user: parsed };
//     }
//   } catch {
//     // Corrupted localStorage entry; clear below.
//   }

//   localStorage.removeItem(TOKEN_STORAGE_KEY);
//   localStorage.removeItem(USER_STORAGE_KEY);
//   return { token: null, user: null };
// }

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [auth, setAuth] = useState<{ token: string | null; user: AuthUser | null }>(
//     () => readStoredAuth()
//   );

//   const logout = useCallback(() => {
//     localStorage.removeItem(TOKEN_STORAGE_KEY);
//     localStorage.removeItem(USER_STORAGE_KEY);
//     setAuth({ token: null, user: null });
//   }, []);

//   const login = useCallback(async (email: string, password: string) => {
//     const data = await loginApi(email, password);
//     if (!isValidAuthUser(data.user)) {
//       throw new Error('Invalid user profile returned by server.');
//     }

//     localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
//     localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
//     flushSync(() => {
//       setAuth({ token: data.token, user: data.user });
//     });
//     return data;
//   }, []);

//   useEffect(() => {
//     const handleUnauthorized = () => {
//       setAuth({ token: null, user: null });
//     };

//     const handleStorage = (event: StorageEvent) => {
//       if (event.key === TOKEN_STORAGE_KEY || event.key === USER_STORAGE_KEY) {
//         setAuth(readStoredAuth());
//       }
//     };

//     window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
//     window.addEventListener('storage', handleStorage);

//     return () => {
//       window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
//       window.removeEventListener('storage', handleStorage);
//     };
//   }, []);

//   const value = useMemo<AuthContextValue>(
//     () => ({
//       user: auth.user,
//       token: auth.token,
//       isAuthenticated: Boolean(auth.token && auth.user),
//       login,
//       logout,
//     }),
//     [auth.token, auth.user, login, logout]
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // eslint-disable-next-line react-refresh/only-export-components
// export function useAuth(): AuthContextValue {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// // }
// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
//   type ReactNode,
// } from 'react';
// import { flushSync } from 'react-dom';
// import { loginApi } from '../api/auth';
// import {
//   AUTH_UNAUTHORIZED_EVENT,
//   TOKEN_STORAGE_KEY,
//   USER_STORAGE_KEY,
// } from '../api/client';
// import type { AuthUser, LoginResponse } from '../types';

// interface AuthContextValue {
//   user: AuthUser | null;
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<LoginResponse>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// function isValidAuthUser(value: unknown): value is AuthUser {
//   if (!value || typeof value !== 'object') {
//     return false;
//   }

//   const candidate = value as Record<string, unknown>;
//   return (
//     typeof candidate.id === 'string' &&
//     typeof candidate.name === 'string' &&
//     typeof candidate.email === 'string' &&
//     (candidate.role === 'admin' || candidate.role === 'employee')
//   );
// }

// function readStoredAuth(): { token: string | null; user: AuthUser | null } {
//   const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);
//   const rawUser = sessionStorage.getItem(USER_STORAGE_KEY);

//   if (!token || !rawUser) {
//     sessionStorage.removeItem(TOKEN_STORAGE_KEY);
//     sessionStorage.removeItem(USER_STORAGE_KEY);
//     return { token: null, user: null };
//   }

//   try {
//     const parsed: unknown = JSON.parse(rawUser);
//     if (isValidAuthUser(parsed)) {
//       return { token, user: parsed };
//     }
//   } catch {
//     // Corrupted sessionStorage entry; clear below.
//   }

//   sessionStorage.removeItem(TOKEN_STORAGE_KEY);
//   sessionStorage.removeItem(USER_STORAGE_KEY);
//   return { token: null, user: null };
// }

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [auth, setAuth] = useState<{ token: string | null; user: AuthUser | null }>(
//     () => readStoredAuth()
//   );

//   const logout = useCallback(() => {
//     sessionStorage.removeItem(TOKEN_STORAGE_KEY);
//     sessionStorage.removeItem(USER_STORAGE_KEY);
//     setAuth({ token: null, user: null });
//   }, []);

//   const login = useCallback(async (email: string, password: string) => {
//     const data = await loginApi(email, password);
//     if (!isValidAuthUser(data.user)) {
//       throw new Error('Invalid user profile returned by server.');
//     }

//     sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token);
//     sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
//     flushSync(() => {
//       setAuth({ token: data.token, user: data.user });
//     });
//     return data;
//   }, []);

//   useEffect(() => {
//     const handleUnauthorized = () => {
//       setAuth({ token: null, user: null });
//     };

//     const handleStorage = (event: StorageEvent) => {
//       if (
//         event.storageArea === sessionStorage &&
//         (event.key === TOKEN_STORAGE_KEY || event.key === USER_STORAGE_KEY)
//       ) {
//         setAuth(readStoredAuth());
//       }
//     };

//     window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
//     window.addEventListener('storage', handleStorage);

//     return () => {
//       window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
//       window.removeEventListener('storage', handleStorage);
//     };
//   }, []);

//   const value = useMemo<AuthContextValue>(
//     () => ({
//       user: auth.user,
//       token: auth.token,
//       isAuthenticated: Boolean(auth.token && auth.user),
//       login,
//       logout,
//     }),
//     [auth.token, auth.user, login, logout]
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // eslint-disable-next-line react-refresh/only-export-components
// export function useAuth(): AuthContextValue {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { loginApi } from '../api/auth';
import {
  AUTH_UNAUTHORIZED_EVENT,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from '../api/client';
import type { AuthUser, LoginResponse } from '../types';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isValidAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    (candidate.role === 'admin' || candidate.role === 'employee')
  );
}

function readStoredAuth(): { token: string | null; user: AuthUser | null } {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  const rawUser = localStorage.getItem(USER_STORAGE_KEY);

  if (!token || !rawUser) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    return { token: null, user: null };
  }

  try {
    const parsed: unknown = JSON.parse(rawUser);
    if (isValidAuthUser(parsed)) {
      return { token, user: parsed };
    }
  } catch {
    // Corrupted localStorage entry; clear below.
  }

  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
  return { token: null, user: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<{ token: string | null; user: AuthUser | null }>(
    () => readStoredAuth()
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setAuth({ token: null, user: null });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginApi(email, password);
    if (!isValidAuthUser(data.user)) {
      throw new Error('Invalid user profile returned by server.');
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
    flushSync(() => {
      setAuth({ token: data.token, user: data.user });
    });
    return data;
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      setAuth({ token: null, user: null });
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === TOKEN_STORAGE_KEY || event.key === USER_STORAGE_KEY) {
        setAuth(readStoredAuth());
      }
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: auth.user,
      token: auth.token,
      isAuthenticated: Boolean(auth.token && auth.user),
      login,
      logout,
    }),
    [auth.token, auth.user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
