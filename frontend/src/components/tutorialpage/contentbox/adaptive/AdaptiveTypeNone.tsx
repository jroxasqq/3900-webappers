import { useState } from "react";
import { MenuItem, Select } from "@mui/material";

const AdaptiveTypeNone = ({ titles }: { titles: string[] }) => {
  const [nextQuestion, setNextQuestion] = useState('');

  return (
    <Select
      sx={{ width: '35%' }}
      id='pathway-type-select'
      defaultValue={nextQuestion}
      onChange={(e) => setNextQuestion(e.target.value)}
    >
      {titles.map(title => (
        <MenuItem value={title} key={title}>{title}</MenuItem>
      ))}
    </Select>
  )
}

export default AdaptiveTypeNone;