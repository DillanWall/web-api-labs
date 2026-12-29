import { createContext, useState } from 'react';
import { login, signup } from '../api/tasky-api';

export const AuthContext = createContext(null); // eslint-disable-line react-refresh/only-export-components

const AuthContextProvider = ({ children }) => {
  const existingToken = localStorage.getItem('token');
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(existingToken));
  const [authToken, setAuthToken] = useState(existingToken);
  const [userName, setUserName] = useState(localStorage.getItem('username') || '');

  const setToken = (data) => {
    localStorage.setItem('token', data);
    setAuthToken(data);
  };

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    if (result.token) {
      setToken(result.token);
      localStorage.setItem('username', username);
      setIsAuthenticated(true);
      setUserName(username);
    }
    return result;
  };

  const register = async (username, password) => {
    return signup(username, password);
  };

  const signout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setAuthToken(null);
    setIsAuthenticated(false);
    setUserName('');
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        authToken,
        authenticate,
        register,
        signout,
        userName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
