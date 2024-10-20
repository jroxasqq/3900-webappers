import { Box, MenuItem, Select, Typography } from "@mui/material";
import { useState } from "react";

const AdaptiveTypeIndividualAnswers = ({
  titles,
  sectionContent
}: {
  titles: string[],
  sectionContent: { options?: string[] }
}) => {
  const [nextQuestions, setNextQuestions] = useState({});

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
        defaultValue=''
        onChange={(e) => setNextQuestions({ ...nextQuestions, [option]: e.target.value })}
      >
        {titles.map(title => (
          <MenuItem value={title}>{title}</MenuItem>
        ))}
      </Select>
    </Box>
  ))
  )
}

export default AdaptiveTypeIndividualAnswers;