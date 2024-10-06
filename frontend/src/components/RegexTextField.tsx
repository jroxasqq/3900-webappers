import { TextField } from "@mui/material";

// A text field that uses regex for validity checking
const RegexTextField: React.FC<{
  label: string;
  value: string;
  setValue: (value: string) => void;
  error: boolean;
  setError: (error: boolean) => void;
  regex: RegExp;
  helperText: string;
  errorText: string;
}> = ({
  label,
  value,
  setValue,
  error,
  setError,
  regex,
  helperText,
  errorText,
}) => {
  const handleInput: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const inputValue = e.target.value.toUpperCase();
    setValue(inputValue);

    // Validate input against the regex
    if (inputValue.match(regex)) {
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <TextField
      label={label}
      variant="outlined"
      value={value}
      error={error}
      onChange={handleInput}
      helperText={error ? errorText : helperText}
    />
  );
};

export default RegexTextField;
