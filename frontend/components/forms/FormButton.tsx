'use client';
import { Box, Button } from '@mui/material';

const FormButton: React.FC<{ label: string }> = ({ label }) => {
  return (
    <Button
      sx={{
        padding: '0.5em 1.5em',
        backgroundColor: 'white',
        color: 'black',
        fontSize: '1.2em',
        fontWeight: 'bold',
        borderRadius: '0.8em',
        boxShadow: '-5px 5px #d0e2fb',
        '& :hover': {
          backgroundColor: 'gray',
        }
      }}
      component='button'
      onClick={() => console.log("clicked login button")}
    >
      {label}
    </Button>
  )
}

export default FormButton;