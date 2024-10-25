import { AdaptiveDataIndividualAnswers, SectionsData } from "@/types";
import { Box, MenuItem, Select, SelectChangeEvent, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const maxAttempts = 5;
const attemptsRange = Array.from(Array(maxAttempts + 1).keys()).slice(1);

const AdaptiveTypeIndividualAnswers = ({
  titles,
  sectionContent,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}: {
  titles: string[],
  sectionContent: { options?: string[] },
  adaptiveData: AdaptiveDataIndividualAnswers,
  setAdaptiveData: Function,
  sectionsData: SectionsData
}) => {
  const [nextQuestions, setNextQuestions] = useState({ pathways: adaptiveData.pathways || {} });
  const [attempts, setAttempts] = useState(adaptiveData.attempts || '1');

  useEffect(() => {
    // If a option doesn't have a set next question, simply set it to 'End' in adaptiveData.
    // This is so the pathways of the adaptiveData has a (key, value) pair for each (option, next question).
    if (sectionContent.options)
      for (const option of sectionContent.options)
        if (!(option in nextQuestions.pathways))
          setNextQuestions({ pathways: { ...nextQuestions.pathways, [option]: 'End' } });

    setAdaptiveData({
      type: adaptiveData.type,
      pathways: nextQuestions.pathways,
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

  const handleChangePathway = (
    e: { target: { value: string } },
    option: string
  ) => {
    if (e.target.value === 'End')
      setNextQuestions({
        pathways: {
          ...nextQuestions.pathways,
          [option]: 'End'
        }
      });
    else
      setNextQuestions({
        pathways: {
          ...nextQuestions.pathways,
          [option]: sectionsData[e.target.value].contentId
        }
      });
  }

  return (
    <>
      {sectionContent.options && sectionContent.options.map(option => (
        <Box key={option}>
          <Box
            sx={{
              marginBottom: '1em',
              alignItems: 'center',
              display: 'flex',
              flexDirection: 'row'
            }}
          >
            <Typography sx={{ width: '5em' }} noWrap>{option}</Typography>
            <Select
              sx={{ width: '35%' }}
              id='pathway-type-select'
              value={getTitle(nextQuestions.pathways[option])}
              onChange={(e) => handleChangePathway(e, option)}
            >
              {titles.map(title => (
                <MenuItem value={title} key={title}>{title}</MenuItem>
              ))}
            </Select>
          </Box>
        </Box>
      ))}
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

export default AdaptiveTypeIndividualAnswers;