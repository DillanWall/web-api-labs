import { useContext, useState } from 'react';
import { Navigate } from 'react-router';
import { Button, Container, Stack, TextField, Typography } from '@mui/material';
import { AuthContext } from '../contexts/authContext';

const SignUpPage = () => {
  const context = useContext(AuthContext);
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [registered, setRegistered] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const register = async () => {
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!userName.trim()) {
      setErrorMessage('Username is required.');
      return;
    }
    if (!passwordPattern.test(password)) {
      setErrorMessage(
        'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character.',
      );
      return;
    }
    if (password !== passwordAgain) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    try {
      const result = await context.register(userName, password);
      if (result.success) {
        setRegistered(true);
      } else {
        setErrorMessage(result.msg || 'Registration failed. Please try again.');
      }
    } catch {
      setErrorMessage('Unable to register right now. Please try again.');
    }
  };

  if (registered) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">SignUp page</Typography>

        <Typography>
          You must register a username and password to log in. Usernames must be
          unique and passwords must contain a minimum of 8 characters (with at
          least one uppercase letter, one lowercase letter, one number, and one
          symbol).
        </Typography>

        <TextField
          label="User name"
          value={userName}
          onChange={(event) => {
            setUserName(event.target.value);
            setErrorMessage('');
          }}
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setErrorMessage('');
          }}
        />
        <TextField
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={(event) => {
            setPasswordAgain(event.target.value);
            setErrorMessage('');
          }}
        />

        {errorMessage && (
          <Typography color="error" role="alert">
            {errorMessage}
          </Typography>
        )}

        <Button variant="contained" onClick={register}>
          Register
        </Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;
