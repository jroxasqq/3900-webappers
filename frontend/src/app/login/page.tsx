'use client'

import { useState } from 'react';
import { Link, Typography } from '@mui/material';
import { useRouter } from "next/navigation";
import axios, { AxiosError } from 'axios';

import config from '@/src/config.json';

import FormBase from '@/src/components/forms/FormBase';
import Logo from '@/src/components/forms/Logo';
import EmailInput from '@/src/components/forms/EmailInput';
import PasswordInput from '@/src/components/forms/PasswordInput';
import FormButton from '@/src/components/forms/FormButton';
import { useAppContext } from '@/src/context';

/**
 * A login page for all users.
 */
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { role, setRole } = useAppContext();

  const router = useRouter();

  const handleLogin = async () => {
    const validEmail = email.match('^z[1-9][0-9]{6}@ad\.unsw\.edu\.au$') != null;
    const validPassword = password.match('.+') != null;

    // Invalid email or password, don't login.
    if (!validEmail || !validPassword) {
      setErrorMessage('Invalid email or password');
      return;
    }

    const body = { email, password };
    try {
      const res = await axios.post(`${config.BASE_URL}/api/auth/login`, body);

      // Set token value.
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.user_id);

      // Redirect to different pages based on type of user logged in.
      setRole(res.data.role);
      router.push(`/${res.data.role}`);
    } catch (error) {
      if (error instanceof AxiosError)
        setErrorMessage(error.response?.data?.error);
      console.log(error);
    }
  }

  return (
    <FormBase>
      <Logo />
      <EmailInput setEmail={setEmail} />
      <PasswordInput setPassword={setPassword} />
      <FormButton label='LOG IN' handleClick={handleLogin} />
      <Typography
        sx={{ color: 'red' }}
        variant='h5'
      >
        {errorMessage}
      </Typography>
      <Link
        sx={{
          color: 'black',
          textDecorationColor: 'black'
        }}
        variant='h5'
        href='register/student'
      >
        Create a new account
      </Link>
    </FormBase>
  );
}

export default Login;