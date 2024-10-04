import { TextField } from '@mui/material';

const TextInput: React.FC<
  {
    placeholder: string,
    setValue: (value: string) => void,
    setError: (error: boolean) => void,
    error: boolean,
    errorText: string,
    regex: string,
    size?: string,
    type?: string
  }
> = (
  {
    placeholder,
    setValue,
    setError,
    error,
    errorText,
    regex,
    size = '1.2em',
    type = 'text'
  }
) => {
    const handleInput: React.FocusEventHandler<HTMLInputElement> = (e) => {
      const input = e.target.value.trim();
      input.match(regex) ? setError(false) : setError(true);
    };

    return (
      <TextField
        sx={{
          width: '100%',
          '& .MuiOutlinedInput-root': {
            backgroundColor: error ? 'lightcoral' : 'white',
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
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleInput}
        error={error}
        helperText={error ? errorText : ''}
        type={type}
      />
    )
  }

export default TextInput;