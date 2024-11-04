import { useState } from "react";
import TextInput from "./TextInput";

/**
 * A text input for entering classroom codes
 */
const ConfirmCodeInput = ({ setCode }: { setCode: (code: string) => void }) => {
  const [error, setError] = useState(false);

  return (
    <TextInput
      placeholder='123456'
      setValue={setCode}
      error={error}
      setError={setError}
      errorText={'6 digit code required'}
      regex='^[0-9]{6}$'
      size='2em'
    />
  )
}

export default ConfirmCodeInput;