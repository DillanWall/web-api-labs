import { useContext, useState } from 'react';
import { Button, Container, Stack, TextField, Typography } from '@mui/material';
import { Navigate, useLocation } from 'react-router';
import { Link } from 'react-router';
import { AuthContext } from '../contexts/authContext';

const LoginPage = () => {
  const context = useContext(AuthContext);
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const login = async () => {
    setErrorMessage('');
    try {
      const result = await context.authenticate(userName, password);
      if (!result.token) {
        setErrorMessage(result.msg || 'Unable to log in. Please check your details.');
      }
    } catch {
      setErrorMessage('Unable to log in right now. Please try again.');
    }
  };

  if (context.isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">Login page</Typography>
        <Typography>You must log in to view the protected pages</Typography>

        <TextField
          id="username"
          label="User name"
          onChange={(event) => setUserName(event.target.value)}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          onChange={(event) => setPassword(event.target.value)}
        />

        {errorMessage && (
          <Typography color="error" role="alert">
            {errorMessage}
          </Typography>
        )}

        <Button variant="contained" onClick={login}>
          Log in
        </Button>

        <Typography>
          Not Registered? <Link to="/signup">Sign Up!</Link>
        </Typography>
      </Stack>
    </Container>
  );
};

export default LoginPage;
