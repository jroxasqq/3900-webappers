import { Box, Input, Typography } from "@mui/material";
import { ReactNode, useEffect } from "react";

const ContentBox = (props: {
  children: ReactNode | Iterable<ReactNode>,
  title: string,
  role: string,
  titles?: string[],
  setSelected?: Function
}) => {
  // When title input is focused and the 'enter' key is pressed.
  const handleTitleChange = (e: {
    target: any,
    key: string
  }) => {
    if (e.key === 'Enter' && props.titles && props.setSelected) {
      props.titles[props.titles.indexOf(props.title)] = e.target.value;
      props.setSelected(e.target.value);

      const titleInput = document.getElementById('content-box-title') as HTMLInputElement;
      titleInput.blur();
    }
  }

  useEffect(() => {
    const titleInput = document.getElementById('content-box-title') as HTMLInputElement;
    titleInput.value = props.title;
  }, [props.title]);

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
      {(props.role === 'student')
        ? <Typography
          sx={{
            padding: '0.5rem 2.5rem',
            color: 'white',
          }}
          variant='h5'
        >
          {props.title}
        </Typography>
        : <Input
          sx={{
            margin: '0.2rem 2.5rem',
            color: 'white',
            fontSize: '1.5em',
            ':before': { borderBottomColor: '#8d5dd7' },
            ':after': { borderBottomColor: '#8d5dd7' }
          }}
          id='content-box-title'
          onKeyUp={handleTitleChange}
        />
      }
      <Box
        sx={{
          padding: '1rem 2.5rem',
          flexGrow: 1,
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {props.children}
      </Box>
    </Box>
  )
}

export default ContentBox;