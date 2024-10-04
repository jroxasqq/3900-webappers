'use client'

import { Link } from '@mui/material';
import { useRouter } from "next/navigation";

import FormBase from '@/src/components/forms/FormBase';
import TextInput from '@/src/components/forms/TextInput';
import Logo from '@/src/components/forms/Logo';
import FormButton from '@/src/components/forms/FormButton';

const Login = () => {
  const router = useRouter();

  const handleLogin = () => router.push('/');

  return (
    <FormBase>
      <Logo />
      <TextInput placeholder='z1234567@ad.unsw.edu.au' />
      <TextInput placeholder='password' />
      <FormButton label='LOG IN' handleClick={handleLogin} />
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