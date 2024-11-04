import { useState } from "react";
import TextInput from "./TextInput";

/**
 * A text input for name with error checking
 */
const NameInput = ({ setName }: { setName: (password: string) => void }) => {
  const [error, setError] = useState(false);

  return (
    <TextInput
      placeholder='name'
      setValue={setName}
      error={error}
      setError={setError}
      errorText={'Name must not be empty'}
      regex='.+'
    />
  )
}

export default NameInput;