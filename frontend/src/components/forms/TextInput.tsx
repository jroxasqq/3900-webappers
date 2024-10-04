import { TextField } from '@mui/material';

const TextInput: React.FC<
  {
    placeholder: string,
    size?: string
  }
> = (
  {
    placeholder,
    size = '1.2em'
  }
) => {
    return (
      <TextField
        sx={{
          width: '100%',
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'white',
            borderRadius: '0.5em',
            boxShadow: '-5px 5px #d0e2fb',
            fontSize: size,
            '& fieldset': {
              border: 'none',
            },
            '&.Mui-focused fieldset': {
              border: 'none',
            },
            '&:hover fieldset': {
              border: 'none',
            },
          }
        }}
        variant='outlined'
        placeholder={placeholder}
      />
    )
  }

export default TextInput;