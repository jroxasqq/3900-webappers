import { useState } from "react";
import TextInput from "./TextInput";

/**
 * A text input for emails
 */
const EmailInput = ({ setEmail }: { setEmail: (email: string) => void }) => {
  const [error, setError] = useState(false);

  return (
    <TextInput
      placeholder='email (z1234567@ad.unsw.edu.au)'
      setValue={setEmail}
      error={error}
      setError={setError}
      errorText={'Email must be in the format \'z1234567@ad.unsw.edu.au\''}
      regex='^z[1-9][0-9]{6}@ad\.unsw\.edu\.au$'
    />
  )
}

export default EmailInput;