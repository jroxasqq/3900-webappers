import { AdaptiveData, AdaptiveDataIndividualAnswers, SectionsData } from "@/types";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";

type AdaptiveTypeIndividualAnswersProps = {
  selected: string,
  titles: string[],
  sectionContent: { options?: string[] },
  adaptiveData: AdaptiveDataIndividualAnswers,
  setAdaptiveData: (_: AdaptiveData) => void,
  sectionsData: SectionsData
}

const maxAttempts = 5;
const attemptsRange = Array.from(Array(maxAttempts + 1).keys()).slice(1);

/**
 * Input form for "individual answers" adaptive type
 */
const AdaptiveTypeIndividualAnswers: React.FC<AdaptiveTypeIndividualAnswersProps> = ({
  selected,
  titles,
  sectionContent,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}) => {
  const [nextQuestions, setNextQuestions] = useState({ pathways: adaptiveData.pathways || {} });
  const [attempts, setAttempts] = useState(adaptiveData.attempts || '1');

  useEffect(() => {
    const selectedAdaptiveData = (sectionsData[selected].adaptiveData as AdaptiveDataIndividualAnswers);
    setNextQuestions({ pathways: selectedAdaptiveData.pathways });
  }, [selected]);

  useEffect(() => {
    // If a option doesn't have a set next question, simply set it to 'End' in adaptiveData.
    // This is so the pathways of the adaptiveData has a (key, value) pair for each (option, next question).
    if (sectionContent.options) {
      for (const option of sectionContent.options) {
        if (!(option in nextQuestions.pathways))
          setNextQuestions({ pathways: { ...nextQuestions.pathways, [option]: 'End' } });
      }
    }
    setAdaptiveData({
      type: adaptiveData.type,
      pathways: nextQuestions.pathways,
      attempts: parseInt(attempts.toString()),
    });
  }, [nextQuestions, attempts, sectionContent.options]);

  const getContentId = (title: string) => {
    for (const id of Object.keys(sectionsData))
      if (sectionsData[id].sectionTitle === title)
        return id;

    // If not found, it must be 'End';
    return 'End';
  }

  const handleChangePathway = (
    e: { target: { value: string } },
    option: string
  ) => {
    setNextQuestions({
      pathways: {
        ...nextQuestions.pathways,
        [option]: getContentId(e.target.value)
      }
    });
  }

  const getValue = (option: string) => {
    const optionValue = nextQuestions.pathways[option];
    const isValid = sectionsData[optionValue] && titles.includes(sectionsData[optionValue].sectionTitle);
    const notLoaded = Object.keys(nextQuestions.pathways).length === 0;
    const isEnd = optionValue === 'End';
    return (!isValid || notLoaded || isEnd)
      ? 'End'
      : sectionsData[nextQuestions.pathways[option]].sectionTitle;
  }

  return (
    <>
      {sectionContent.options &&
        Object.keys(nextQuestions.pathways).length === sectionContent.options.length &&
        sectionContent.options.map(option => (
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
                value={getValue(option)}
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