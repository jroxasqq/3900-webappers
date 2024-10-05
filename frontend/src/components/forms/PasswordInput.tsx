import { useState } from "react";
import TextInput from "./TextInput";

const PasswordInput: React.FC<
  {
    setPassword: (password: string) => void,
    placeholder?: string
  }
> = (
  {
    setPassword,
    placeholder = 'password'
  }
) => {
    const [error, setError] = useState(false);

    return (
      <TextInput
        placeholder={placeholder}
        setValue={setPassword}
        error={error}
        setError={setError}
        errorText={'Password must not be empty'}
        regex='.+'
        type='password'
      />
    )
  }

export default PasswordInput;