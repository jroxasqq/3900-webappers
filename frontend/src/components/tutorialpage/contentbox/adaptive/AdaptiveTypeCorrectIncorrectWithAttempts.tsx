import { useEffect, useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { AdaptiveDataCorrectIncorrectWithAttempts } from "@/types";

const maxAttempts = 5;
const attemptsRange = Array.from(Array(maxAttempts + 1).keys()).slice(1);

const AdaptiveTypeCorrectIncorrectWithAttempts = ({
  titles,
  adaptiveData,
  setAdaptiveData
}: {
  titles: string[],
  adaptiveData: AdaptiveDataCorrectIncorrectWithAttempts,
  setAdaptiveData: Function
}) => {
  const [nextQuestions, setNextQuestions] = useState({
    correct: adaptiveData.correct || 'End',
    incorrect: adaptiveData.incorrect || 'End',
  });
  const [attempts, setAttempts] = useState('1');

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      correct: nextQuestions.correct,
      incorrect: nextQuestions.incorrect,
      attempts
    });
  }, [nextQuestions, attempts]);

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
          marginBottom: '1em',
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
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'row'
        }}
      >
        <Typography sx={{ width: '5em' }}>Attempts</Typography>
        <Select
          sx={{ width: '35%' }}
          id='pathway-type-select'
          value={attempts}
          onChange={(e) => setAttempts(e.target.value)}
        >
          {attemptsRange.map(n => (
            <MenuItem value={n} key={n}>{n}</MenuItem>
          ))}
        </Select>
      </Box>
    </>
  )
}

export default AdaptiveTypeCorrectIncorrectWithAttempts;