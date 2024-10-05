import { Box } from "@mui/material";
import { ReactNode } from "react";

import logoImage from '@/assets/Catalyst.svg';

// This is the background and styling for the login, register and confirmation pages.
const FormBase = (props: { children: Iterable<ReactNode> }) => {
  return (
    <>
      <Box
        sx={{
          height: '10vh',
          width: '100%',
          paddingLeft: '1em',
          alignContent: 'center',
          backgroundColor: 'white'
        }}
      >
        <Box
          sx={{ height: '3em' }}
          component='img'
          src={logoImage.src}
        />
      </Box>
      <Box
        sx={{
          height: '90vh',
          width: '100vw',
          backgroundColor: '#f3f5fb',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Box
          sx={{
            width: '30%',
            gap: '1.6em',
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {props.children}
        </Box>
      </Box>
    </>
  )
}

export default FormBase;