'use client'

import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import FormBase from "@/src/components/forms/FormBase";
import BackLink from "@/src/components/forms/BackLink";
import TextInput from "@/src/components/forms/TextInput";
import FormButton from "@/src/components/forms/FormButton";

const StudentRegistration = () => {
  const router = useRouter();

  const handleRegister = () => router.push('/register/confirmation');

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
        Register as a student
      </Typography>
      <TextInput placeholder='email' />
      <TextInput placeholder='password' />
      <FormButton label='REGISTER' handleClick={handleRegister} />
    </FormBase>
  );
}

export default StudentRegistration;