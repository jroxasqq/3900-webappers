import { Box, Typography } from "@mui/material";

import TextInput from "@/components/forms/TextInput";
import FormButton from "@/components/forms/FormButton";

const EducatorRegistration = () => {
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
          width: '30%',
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
          Register as an educator
        </Typography>
        <TextInput placeholder='email' />
        <TextInput placeholder='password' />
        <FormButton label='REGISTER' />
      </Box>
    </Box>
  );
}

export default EducatorRegistration;