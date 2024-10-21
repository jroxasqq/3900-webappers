import { AdaptiveDataIndividualAnswers } from "@/types";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const AdaptiveTypeIndividualAnswers = ({
  titles,
  sectionContent,
  adaptiveData,
  setAdaptiveData
}: {
  titles: string[],
  sectionContent: { options?: string[] },
  adaptiveData: AdaptiveDataIndividualAnswers,
  setAdaptiveData: Function
}) => {
  const [nextQuestions, setNextQuestions] = useState({ pathways: adaptiveData.pathways || {} });

  useEffect(() => {
    // If a option doesn't have a set next question, simply set it to 'End' in adaptiveData.
    // This is so the pathways of the adaptiveData has a (key, value) pair for each (option, next question).
    if (sectionContent.options)
      for (const option of sectionContent.options)
        if (!(option in nextQuestions.pathways))
          setNextQuestions({ pathways: { ...nextQuestions.pathways, [option]: 'End' } });

    setAdaptiveData({
      type: adaptiveData.type,
      pathways: nextQuestions.pathways
    });
  }, [nextQuestions]);

  return (sectionContent.options && sectionContent.options.map(option => (
    <Box
      sx={{
        marginBottom: '1em',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row'
      }}
      key={option}
    >
      <Typography sx={{ width: '5em' }} noWrap>{option}</Typography>
      <Select
        sx={{ width: '35%' }}
        id='pathway-type-select'
        value={nextQuestions.pathways[option] || 'End'}
        onChange={(e) => setNextQuestions({ pathways: { ...nextQuestions.pathways, [option]: e.target.value } })}
      >
        {titles.map(title => (
          <MenuItem value={title} key={title}>{title}</MenuItem>
        ))}
      </Select>
    </Box>
  ))
  )
}

export default AdaptiveTypeIndividualAnswers;