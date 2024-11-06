'use client'

import { useState } from "react";
import { Box, Modal, Typography } from "@mui/material";
import CheckIcon from '@mui/icons-material/Check';
import { useRouter } from "next/navigation";
import axios, { AxiosError } from 'axios';
import hash from 'hash-it';

import config from '@/src/config.json';

import FormBase from "@/src/components/forms/FormBase";
import FormButton from "@/src/components/forms/FormButton";
import BackLink from "@/src/components/forms/BackLink";
import ConfirmCodeInput from "@/src/components/forms/ConfirmCodeInput";

/**
 * A page for register confirmation using a one-time pin.
 */
const RegisterConfirmation = () => {
  const email = localStorage.getItem('email');
  const [code, setCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleConfirm = async () => {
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

    try {
      await axios.post(`${config.BASE_URL}/api/auth/confirm/${localStorage.getItem('userId')}`);

      // Show registeration success pop-up for 2 seconds.
      setOpen(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setOpen(false);

      localStorage.removeItem('code');
      router.push('/login');
    } catch (error) {
      if (error instanceof AxiosError)
        setErrorMessage(error.response?.data?.error);
    }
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
      <Modal open={open}>
        <Box
          sx={{
            height: '10em',
            width: '20em',
            position: "absolute" as const,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            outline: 'none',
            borderRadius: '0.5em',
            boxShadow: '-5px 5px #d0e2fb',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <CheckIcon
            sx={{
              color: 'green',
              fontSize: '5em'
            }}
          />
          <Typography
            sx={{
              fontWeight: 'bold'
            }}
            variant="h5"
          >
            Account Registered!
          </Typography>
        </Box>
      </Modal>
    </FormBase >
  );
}

export default RegisterConfirmation;