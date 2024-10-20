import { useEffect, useState } from 'react';
import { MenuItem, Select, Typography } from "@mui/material";

import AdaptiveTypeNone from './adaptive/AdaptiveTypeNone';
import AdaptiveTypeCorrectIncorrect from './adaptive/AdaptiveTypeCorrectIncorrect';
import AdaptiveTypeCorrectIncorrectWithAttempts from './adaptive/AdaptiveTypeCorrectIncorrectWithAttempts';
import AdaptiveTypeIndividualAnswers from './adaptive/AdaptiveTypeIndividualAnswers';

const pathwayTypes = [
  'None',
  'Correct and Incorrect',
  'Correct and Incorrect with attempts',
  'Individual Answers'
];

const AdaptiveDropdowns = ({
  selected,
  titles,
  sectionContent
}: {

  selected: string,
  titles: string[],
  sectionContent: Object
}) => {
  const [pathwayType, setPathwayType] = useState('none');
  const [validTitles, setValidTitles] = useState(titles);

  useEffect(() => {
    // valid titles are titles that occur after the urrectly selected section (to prevent cycles in adaptive pathway).
    setValidTitles(['End', ...titles.slice(titles.indexOf(selected) + 1)]);
  }, [selected, titles]);

  const getNextQuestion = () => {
    switch (pathwayType) {
      case 'none':
        return <AdaptiveTypeNone titles={validTitles} />;
      case 'correct and incorrect':
        return <AdaptiveTypeCorrectIncorrect titles={validTitles} />
      case 'correct and incorrect with attempts':
        return <AdaptiveTypeCorrectIncorrectWithAttempts titles={validTitles} />
      case 'individual answers':
        return <AdaptiveTypeIndividualAnswers titles={validTitles} sectionContent={sectionContent} />
    }
  }

  return (
    <>
      <Typography sx={{ fontWeight: 'bold' }}>Adaptive Pathway Type</Typography>
      <Select
        sx={{ width: '35%' }}
        defaultValue='none'
        onChange={(e) => setPathwayType(e.target.value)}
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