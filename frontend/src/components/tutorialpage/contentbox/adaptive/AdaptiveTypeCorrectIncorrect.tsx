import { useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";

const AdaptiveTypeCorrectIncorrect = ({ titles }: { titles: string[] }) => {
  const [nextQuestions, setNextQuestions] = useState({});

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
          defaultValue=''
          onChange={(e) => setNextQuestions({ ...nextQuestions, 'correct': e.target.value })}
        >
          {titles.map(title => (
            <MenuItem value={title}>{title}</MenuItem>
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
          defaultValue=''
          onChange={(e) => setNextQuestions({ ...nextQuestions, 'incorrect': e.target.value })}
        >
          {titles.map(title => (
            <MenuItem value={title}>{title}</MenuItem>
          ))}
        </Select>
      </Box>
    </>
  )
}

export default AdaptiveTypeCorrectIncorrect;