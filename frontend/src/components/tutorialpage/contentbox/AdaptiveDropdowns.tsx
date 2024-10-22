import { useEffect, useState } from 'react';
import { MenuItem, Select, Typography } from "@mui/material";

import AdaptiveTypeNone from './adaptive/AdaptiveTypeNone';
import AdaptiveTypeCorrectIncorrect from './adaptive/AdaptiveTypeCorrectIncorrect';
import AdaptiveTypeCorrectIncorrectWithAttempts from './adaptive/AdaptiveTypeCorrectIncorrectWithAttempts';
import AdaptiveTypeIndividualAnswers from './adaptive/AdaptiveTypeIndividualAnswers';

import {
  AdaptiveData,
  AdaptiveDataCorrectIncorrect,
  AdaptiveDataCorrectIncorrectWithAttempts,
  AdaptiveDataIndividualAnswers,
  AdaptiveDataNone
} from '@/types';

const pathwayTypes = [
  'None',
  'Correct and Incorrect',
  'Correct and Incorrect with attempts',
  'Individual Answers'
];

const AdaptiveDropdowns = ({
  selected,
  titles,
  sectionContent,
  adaptiveData,
  setAdaptiveData
}: {

  selected: string,
  titles: string[],
  sectionContent: Object,
  adaptiveData: AdaptiveData,
  setAdaptiveData: Function
}) => {
  const [validTitles, setValidTitles] = useState(['End', ...titles]);

  useEffect(() => {
    // valid titles are those that occur after the currectly selected section (to prevent cycles
    // in the adaptive pathway).
    setValidTitles(['End', ...titles.slice(titles.indexOf(selected) + 1)]);
  }, [selected, titles]);

  const getNextQuestion = () => {
    switch (adaptiveData.type) {
      case 'none':
        return <AdaptiveTypeNone
          titles={validTitles}
          adaptiveData={adaptiveData as AdaptiveDataNone}
          setAdaptiveData={setAdaptiveData}
        />;
      case 'correct and incorrect':
        return <AdaptiveTypeCorrectIncorrect
          titles={validTitles}
          adaptiveData={adaptiveData as AdaptiveDataCorrectIncorrect}
          setAdaptiveData={setAdaptiveData}
        />
      case 'correct and incorrect with attempts':
        return <AdaptiveTypeCorrectIncorrectWithAttempts
          titles={validTitles}
          adaptiveData={adaptiveData as AdaptiveDataCorrectIncorrectWithAttempts}
          setAdaptiveData={setAdaptiveData}
        />
      case 'individual answers':
        return <AdaptiveTypeIndividualAnswers
          titles={validTitles}
          sectionContent={sectionContent}
          adaptiveData={adaptiveData as AdaptiveDataIndividualAnswers}
          setAdaptiveData={setAdaptiveData}
        />
    }
  }

  return (
    <>
      <Typography sx={{ fontWeight: 'bold' }}>Adaptive Pathway Type</Typography>
      <Select
        sx={{ width: '35%' }}
        value={adaptiveData.type || ''}
        onChange={(e) => setAdaptiveData({ ...adaptiveData, type: e.target.value })}
      >
        {pathwayTypes.map(type => (
          <MenuItem value={type.toLowerCase()} key={type}>{type}</MenuItem>
        ))}
      </Select>
      <Typography
        sx={{
          marginTop: '1em',
          fontWeight: 'bold'
        }}
      >
        Next Question
      </Typography>
      {getNextQuestion()}
    </>
  )
}

export default AdaptiveDropdowns;