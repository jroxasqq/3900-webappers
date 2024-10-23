import { useEffect, useState } from "react";
import { MenuItem, Select } from "@mui/material";
import { AdaptiveDataNone } from "@/types";

const AdaptiveTypeNone = ({
  titles,
  adaptiveData,
  setAdaptiveData
}: {
  titles: string[],
  adaptiveData: AdaptiveDataNone,
  setAdaptiveData: Function
}) => {
  const [nextQuestion, setNextQuestion] = useState(adaptiveData.next_question || 'End');

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      next_question: nextQuestion
    });
  }, [nextQuestion]);

  return (
    <Select
      sx={{ width: '35%' }}
      id='pathway-type-select'
      value={nextQuestion}
      onChange={(e) => setNextQuestion(e.target.value)}
    >
      {titles.map(title => (
        <MenuItem value={title} key={title}>{title}</MenuItem>
      ))}
    </Select>
  )
}

export default AdaptiveTypeNone;