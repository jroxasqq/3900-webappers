import { Box } from "@mui/material";
import { ReactNode } from "react";

// This is the background and styling for the login, register and confirmation pages.
const FormBase = (props: { children: Iterable<ReactNode> }) => {
  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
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
        {props.children}
      </Box>
    </Box>
  )
}

export default FormBase;