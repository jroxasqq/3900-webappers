import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

const ContentBox = (props: { children: Iterable<ReactNode>, title: string }) => {
  return (
    <Box
      sx={{
        width: '65em',
        minHeight: '30em',
        paddingBottom: '1em',
        backgroundColor: '#8d5dd7',
        borderRadius: '0.5em',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 0 10px black'
      }}
    >
      <Typography
        sx={{
          padding: '0.5rem 2.5rem',
          color: 'white',
        }}
        variant='h5'
      >
        {props.title}
      </Typography>
      <Box
        sx={{
          padding: '0.5rem 2.5rem',
          flexGrow: 1,
          backgroundColor: 'white'
        }}
      >
        {props.children}
      </Box>
    </Box>
  )
}

export default ContentBox;