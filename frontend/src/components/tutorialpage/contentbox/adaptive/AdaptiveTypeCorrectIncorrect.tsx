import { useEffect, useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { AdaptiveData, AdaptiveDataCorrectIncorrect, SectionsData } from "@/types";

type AdaptiveDataCorrectIncorrectProps = {
  selected: string,
  titles: string[],
  adaptiveData: AdaptiveDataCorrectIncorrect,
  setAdaptiveData: (_: AdaptiveData) => void,
  sectionsData: SectionsData
}

const maxAttempts = 5;
const attemptsRange = Array.from(Array(maxAttempts + 1).keys()).slice(1);

/**
 * Input form for "correct and incorrect" adaptive type
 */
const AdaptiveTypeCorrectIncorrect: React.FC<AdaptiveDataCorrectIncorrectProps> = ({
  selected,
  titles,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}) => {
  const [nextQuestions, setNextQuestions] = useState({
    correct: adaptiveData.on_correct || 'End',
    incorrect: adaptiveData.on_incorrect || 'End',
  });

  const [attempts, setAttempts] = useState(adaptiveData.attempts || '1');

  useEffect(() => {
    const selectedAdaptiveData = (sectionsData[selected].adaptiveData as AdaptiveDataCorrectIncorrect);
    setNextQuestions({
      correct: selectedAdaptiveData.on_correct || 'End',
      incorrect: selectedAdaptiveData.on_incorrect || 'End',
    });
  }, [selected]);

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      on_correct: nextQuestions.correct,
      on_incorrect: nextQuestions.incorrect,
      attempts: parseInt(attempts.toString())
    });
  }, [nextQuestions, attempts]);

  const getContentId = (title: string) => {
    for (const id of Object.keys(sectionsData))
      if (sectionsData[id].sectionTitle === title)
        return id;

    // If not found, it must be 'End';
    return 'End';
  }

  const handleChangeCorrect = (e: { target: { value: string; }; }) =>
    setNextQuestions({ ...nextQuestions, correct: getContentId(e.target.value) });

  const handleChangeIncorrect = (e: { target: { value: string; }; }) =>
    setNextQuestions({ ...nextQuestions, incorrect: getContentId(e.target.value) });

  const getCorrectValue = () => {
    const isValid = sectionsData[nextQuestions.correct] && titles.includes(sectionsData[nextQuestions.correct].sectionTitle);
    const isEnd = nextQuestions.correct === 'End';
    return (!isValid || isEnd)
      ? 'End'
      : sectionsData[nextQuestions.correct].sectionTitle
  };

  const getIncorrectValue = () => {
    const isValid = sectionsData[nextQuestions.incorrect] && titles.includes(sectionsData[nextQuestions.incorrect].sectionTitle);
    const isEnd = nextQuestions.incorrect === 'End';
    return (!isValid || isEnd)
      ? 'End'
      : sectionsData[nextQuestions.incorrect].sectionTitle
  };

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
          value={getCorrectValue()}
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
          value={getIncorrectValue()}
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