import { TextField } from '@mui/material';

type TextInputProps = {
  placeholder: string,
  setValue: (value: string) => void,
  setError: (error: boolean) => void,
  error: boolean,
  errorText: string,
  regex: string,
  size?: string,
  type?: string
};

/**
 * A styled text input component
 */
const TextInput: React.FC<TextInputProps> = ({
    placeholder,
    setValue,
    setError,
    error,
    errorText,
    regex,
    size = '1.2em',
    type = 'text'
}) => {
    const handleInput: React.FocusEventHandler<HTMLInputElement> = (e) => {
      const input = e.target.value.trim();
      setError(!input.match(regex));
      setValue(input);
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
        onBlur={handleInput}
        error={error}
        helperText={error ? errorText : ''}
        type={type}
      />
    )
  }

export default TextInput;