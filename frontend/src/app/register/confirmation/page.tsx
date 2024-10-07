'use client'

import { useState } from "react";
import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import hash from 'hash-it';

import FormBase from "@/src/components/forms/FormBase";
import FormButton from "@/src/components/forms/FormButton";
import BackLink from "@/src/components/forms/BackLink";
import ConfirmCodeInput from "@/src/components/forms/ConfirmCodeInput";

const RegisterConfirmation = () => {
  const email = localStorage.getItem('email');
  const [code, setCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const router = useRouter();

  const handleConfirm = () => {
    const validCode = code.match('^[0-9]{6}$') != null;

    if (!validCode) {
      setErrorMessage('Enter the 6 digit code');
      return;
    }

    // Inputted code doesn't match one-time code.
    if (hash(code).toString() !== localStorage.getItem('code')) {
      setErrorMessage('Entered code does not match sent code');
      return;
    }

    localStorage.removeItem('code');
    router.push('/login');
  }

  return (
    <FormBase>
      <BackLink />
      <Typography
        sx={{
          width: '100%',
          fontSize: '2em',
          textAlign: 'left'
        }}
      >
        Enter the 6 digit code sent to <br />
        <b>{email}</b>
      </Typography>
      <ConfirmCodeInput setCode={setCode} />
      <FormButton label='CONFIRM' handleClick={handleConfirm} />
      <Typography
        sx={{ color: 'red' }}
        variant='h5'
      >
        {errorMessage}
      </Typography>
    </FormBase>
  );
}

export default RegisterConfirmation;