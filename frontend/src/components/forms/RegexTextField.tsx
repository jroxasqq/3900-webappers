import { TextField } from "@mui/material";

type RegexTextFieldProps = {
  label: string;
  value: string;
  setValue: (value: string) => void;
  error: boolean;
  setError: (error: boolean) => void;
  regex: RegExp;
  helperText: string;
  errorText: string;
}

/**
 * A text field that uses regex for validity checking
 */
const RegexTextField: React.FC<RegexTextFieldProps> = ({
  label,
  value,
  setValue,
  error,
  setError,
  regex,
  helperText,
  errorText,
}) => {
  const handleInput: React.FocusEventHandler<HTMLInputElement> = (e) => {
    setValue(e.target.value);
    if (e.target.value.match(regex)) {
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <TextField
      label={label}
      variant="outlined"
      defaultValue={value}
      error={error}
      onBlur={handleInput}
      helperText={error ? errorText : helperText}
    />
  );
};

export default RegexTextField;
