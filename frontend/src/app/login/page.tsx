'use client'

import { useState } from 'react';
import { Link, Typography } from '@mui/material';
import { useRouter } from "next/navigation";

import FormBase from '@/src/components/forms/FormBase';
import Logo from '@/src/components/forms/Logo';
import EmailInput from '@/src/components/forms/EmailInput';
import PasswordInput from '@/src/components/forms/PasswordInput';
import FormButton from '@/src/components/forms/FormButton';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const router = useRouter();

  const handleLogin = () => {
    const validEmail = email.match('^z[1-9][0-9]{6}@ad\.unsw\.edu\.au$') != null;
    const validPassword = password.match('.+') != null;
    console.log(`${validEmail} ${validPassword}`);

    // Invalid email or password, don't login.
    if (!validEmail || !validPassword) {
      setError(true);
      return;
    }

    // Redirect to different pages based on type of user logged in.
    router.push('/');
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
        {error ? 'Enter an email and password' : ''}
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