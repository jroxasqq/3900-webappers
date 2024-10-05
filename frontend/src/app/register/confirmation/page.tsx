'use client'

import { useState } from "react";
import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import FormBase from "@/src/components/forms/FormBase";
import FormButton from "@/src/components/forms/FormButton";
import BackLink from "@/src/components/forms/BackLink";
import ConfirmCodeInput from "@/src/components/forms/ConfirmCodeInput";

const RegisterConfirmation = () => {
  const email = localStorage.getItem('email');
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const router = useRouter();

  const handleConfirm = () => {
    const validCode = code.match('^[0-9]{6}$') != null;

    if (!validCode) {
      setError(true);
      return;
    }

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
        {error ? 'Enter the 6 digit code' : ''}
      </Typography>
    </FormBase>
  );
}

export default RegisterConfirmation;