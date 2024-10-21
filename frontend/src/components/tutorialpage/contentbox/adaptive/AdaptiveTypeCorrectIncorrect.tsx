import { useEffect, useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { AdaptiveDataCorrectIncorrect } from "@/types";

const AdaptiveTypeCorrectIncorrect = ({
  titles,
  adaptiveData,
  setAdaptiveData
}: {
  titles: string[],
  adaptiveData: AdaptiveDataCorrectIncorrect,
  setAdaptiveData: Function
}) => {
  const [nextQuestions, setNextQuestions] = useState({
    correct: adaptiveData.correct || 'End',
    incorrect: adaptiveData.incorrect || 'End',
  });

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      correct: nextQuestions.correct,
      incorrect: nextQuestions.incorrect
    });
  }, [nextQuestions]);

  return (
    <>
      <Box
        sx={{
          marginBottom: '1em',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'row'
        }}
      >
        <Typography sx={{ width: '5em' }}>Correct</Typography>
        <Select
          sx={{ width: '35%' }}
          id='pathway-type-select'
          value={nextQuestions.correct}
          onChange={(e) => setNextQuestions({ ...nextQuestions, correct: e.target.value })}
        >
          {titles.map(title => (
            <MenuItem value={title} key={title}>{title}</MenuItem>
          ))}
        </Select>
      </Box>
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'row'
        }}
      >
        <Typography sx={{ width: '5em' }}>Incorrect</Typography>
        <Select
          sx={{ width: '35%' }}
          id='pathway-type-select'
          value={nextQuestions.incorrect}
          onChange={(e) => setNextQuestions({ ...nextQuestions, incorrect: e.target.value })}
        >
          {titles.map(title => (
            <MenuItem value={title} key={title}>{title}</MenuItem>
          ))}
        </Select>
      </Box>
    </>
  )
}

export default AdaptiveTypeCorrectIncorrect;