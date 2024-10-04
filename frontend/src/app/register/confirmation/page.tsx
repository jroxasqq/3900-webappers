import { Box, Typography } from "@mui/material";

import TextInput from "@/components/forms/TextInput";
import FormButton from "@/components/forms/FormButton";

const RegisterConfirmation = () => {
  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        backgroundColor: '#f3f5fb',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex'
      }}
    >
      <Box
        sx={{
          width: '40%',
          gap: '2em',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Typography
          sx={{
            width: '100%',
            color: 'gray',
            fontSize: '1.5em',
            textAlign: 'left'
          }}
        >
          {'＜ Back to login'}
        </Typography>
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
        <FormButton label='CONFIRM' />
      </Box>
    </Box>
  );
}

export default RegisterConfirmation;