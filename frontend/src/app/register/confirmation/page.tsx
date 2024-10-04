'use client'

import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import FormBase from "@/src/components/forms/FormBase";
import TextInput from "@/src/components/forms/TextInput";
import FormButton from "@/src/components/forms/FormButton";
import BackLink from "@/src/components/forms/BackLink";

const RegisterConfirmation = () => {
  const router = useRouter();

  const handleConfirm = () => router.push('/login');
  return (
    <FormBase>
      <BackLink />
      <Typography
        sx={{
          width: '100%',
          fontSize: '2.5em',
          textAlign: 'left'
        }}
      >
        Enter the 6 digit code sent to <br />
        <b>z1234567@ad.unsw.edu.au</b>
      </Typography>
      <TextInput placeholder='123456' size='2em' />
      <FormButton label='CONFIRM' handleClick={handleConfirm} />
    </FormBase>
  );
}

export default RegisterConfirmation;