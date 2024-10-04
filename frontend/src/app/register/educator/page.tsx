'use client'

import { useState } from "react";
import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import FormBase from "@/src/components/forms/FormBase";
import BackLink from "@/src/components/forms/BackLink";
import EmailInput from '@/src/components/forms/EmailInput';
import PasswordInput from '@/src/components/forms/PasswordInput';
import FormButton from "@/src/components/forms/FormButton";

const EducatorRegistration = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const router = useRouter();

  const handleRegister = () => {
    const validEmail = email.match('^z[1-9][0-9]{6}@ad\.unsw\.edu\.au$') != null;
    const validPassword = password.match('.+') != null;
    console.log(`${validEmail} ${validPassword}`);

    // Invalid email or password, don't login.
    if (!validEmail || !validPassword) {
      setError(true);
      return;
    }

    localStorage.setItem('email', email);
    router.push('/register/confirmation');
  }

  return (
    <FormBase>
      <BackLink text='Back to login' link='/login' />
      <Typography
        sx={{
          width: '100%',
          fontSize: '2.5em',
          textAlign: 'left'
        }}
      >
        Register as an educator
      </Typography>
      <EmailInput setEmail={setEmail} />
      <PasswordInput setPassword={setPassword} />
      <FormButton label='REGISTER' handleClick={handleRegister} />
      <Typography
        sx={{ color: 'red' }}
        variant='h5'
      >
        {error ? 'Enter an email and password' : ''}
      </Typography>
    </FormBase>
  );
}

export default EducatorRegistration;