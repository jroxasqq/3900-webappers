import { Box, Typography } from '@mui/material';
import TextInput from '../../components/forms/TextInput';
import Logo from '@/components/forms/Logo';
import FormButton from '@/components/forms/FormButton';

const Login = () => {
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
        <Logo />
        <TextInput placeholder='z1234567@ad.unsw.edu.au' />
        <TextInput placeholder='password' />
        <FormButton label='LOG IN' />
        <Typography
          sx={{
            textDecorationLine: 'underline',
          }}
          variant='h5'
        >
          Create a new account
        </Typography>
      </Box>
    </Box>
  );
}

export default Login;