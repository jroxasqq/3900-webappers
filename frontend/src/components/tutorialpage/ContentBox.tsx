import { KeyboardEvent, ReactNode, useEffect, useState } from "react";
import { Box, Input, Typography } from "@mui/material";

import { SectionsData } from "@/types";

const ContentBox = (props: {
  children: ReactNode | Iterable<ReactNode>,
  title: string,
  role: string,
  titles?: string[],
  setSelected?: Function,
  sectionsData?: SectionsData,
  setSectionsData?: Function
}) => {
  // When title input is changed and 'enter' is pressed, the sidebar should be updated too.
  const handleTitleChange = (e: KeyboardEvent<HTMLInputElement>) => {
    const titleInput = document.getElementById('content-box-title') as HTMLInputElement;
    const isDuplicateTitle = props.titles && props.titles.includes(titleInput.value.trim()) && (titleInput.value !== props.title);
    if (e.key === 'Enter' && !isDuplicateTitle) {
      if (props.titles && props.setSelected) {
        props.titles[props.titles.indexOf(props.title)] = titleInput.value;
        props.setSelected(titleInput.value);

        // Remove previous value from sectionsData.
        if (props.sectionsData && props.setSectionsData)
          props.setSectionsData(Object.fromEntries(
            Object.entries(props.sectionsData).filter(([sectionTitle]) => sectionTitle !== props.title))
          );
      }
    } else if (e.key === 'Enter' && isDuplicateTitle) {
      titleInput.value = '';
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
          placeholder='Title value must be unique'
          onKeyDown={handleTitleChange}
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
        <Typography
          sx={{ marginBottom: '2em' }}
          variant='h6'
        >
          ^ Press 'enter' to submit title change
        </Typography>
        {props.children}
      </Box>
    </Box>
  )
}

export default ContentBox;