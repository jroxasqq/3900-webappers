import { useState } from "react";
import TextInput from "./TextInput";

const PasswordInput = ({ setPassword }: { setPassword: (password: string) => void }) => {
  const [error, setError] = useState(false);

  return (
    <TextInput
      placeholder='password'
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