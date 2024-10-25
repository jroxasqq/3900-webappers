import { useEffect, useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { AdaptiveDataCorrectIncorrect, SectionsData } from "@/types";

const maxAttempts = 5;
const attemptsRange = Array.from(Array(maxAttempts + 1).keys()).slice(1);

const AdaptiveTypeCorrectIncorrect = ({
  titles,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}: {
  titles: string[],
  adaptiveData: AdaptiveDataCorrectIncorrect,
  setAdaptiveData: Function,
  sectionsData: SectionsData
}) => {
  const [nextQuestions, setNextQuestions] = useState({
    correct: adaptiveData.on_correct || 'End',
    incorrect: adaptiveData.on_incorrect || 'End',
  });
  const [attempts, setAttempts] = useState(adaptiveData.attempts || '1');

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      on_correct: nextQuestions.correct,
      on_incorrect: nextQuestions.incorrect,
      attempts
    });
  }, [nextQuestions, attempts]);

  const getTitle = (contentId: string) => {
    for (const sectionTitle of Object.keys(sectionsData))
      if (sectionsData[sectionTitle].contentId === contentId && titles.includes(sectionTitle))
        return sectionTitle;

    // Otherwise not found, set as end.
    return 'End';
  }

  const handleChangeCorrect = (e: { target: { value: string; }; }) => {
    if (e.target.value === 'End')
      setNextQuestions({ ...nextQuestions, correct: 'End' });
    else
      setNextQuestions({ ...nextQuestions, correct: sectionsData[e.target.value].contentId });
  }

  const handleChangeIncorrect = (e: { target: { value: string; }; }) => {
    if (e.target.value === 'End')
      setNextQuestions({ ...nextQuestions, incorrect: 'End' });
    else
      setNextQuestions({ ...nextQuestions, incorrect: sectionsData[e.target.value].contentId });
  }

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
          value={getTitle(nextQuestions.correct)}
          onChange={handleChangeCorrect}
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
          value={getTitle(nextQuestions.incorrect)}
          onChange={handleChangeIncorrect}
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

export default AdaptiveTypeCorrectIncorrect;