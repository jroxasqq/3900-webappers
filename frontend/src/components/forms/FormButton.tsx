'use client'

import { Button } from '@mui/material';
import { MouseEventHandler } from 'react';

/**
 * A labelled button component
 */
const FormButton: React.FC<
  {
    label: string,
    handleClick: MouseEventHandler<HTMLButtonElement>
  }
> = (
  {
    label,
    handleClick
  }
) => {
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
          '&:hover': {
            backgroundColor: 'gray',
          }
        }}
        component='button'
        onClick={handleClick}
      >
        {label}
      </Button>
    )
  }

export default FormButton;