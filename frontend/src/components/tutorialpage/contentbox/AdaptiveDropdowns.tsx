import { useEffect, useState } from 'react';
import { MenuItem, Select, Typography } from "@mui/material";

import AdaptiveTypeNone from './adaptive/AdaptiveTypeNone';
import AdaptiveTypeCorrectIncorrect from './adaptive/AdaptiveTypeCorrectIncorrect';
import AdaptiveTypeIndividualAnswers from './adaptive/AdaptiveTypeIndividualAnswers';

import {
  AdaptiveData,
  AdaptiveDataCorrectIncorrect,
  AdaptiveDataIndividualAnswers,
  AdaptiveDataNone,
  SectionsData
} from '@/types';

const pathwayTypes = [
  'None',
  'Correct and Incorrect',
  'Individual Answers'
];

const AdaptiveDropdowns = ({
  selected,
  titles,
  sectionContent,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}: {
  selected: string,
  titles: string[],
  sectionContent: Object,
  adaptiveData: AdaptiveData,
  setAdaptiveData: Function,
  sectionsData: SectionsData
}) => {
  const [validTitles, setValidTitles] = useState(['End', ...titles]);

  const getTitle = () => sectionsData[selected].sectionTitle;

  useEffect(() => {
    // valid titles are those that occur after the currectly selected section (to prevent cycles
    // in the adaptive pathway).
    setValidTitles(['End', ...titles.slice(titles.indexOf(getTitle()) + 1)]);
  }, [selected, titles]);

  const getNextSection = () => {
    switch (adaptiveData.type) {
      case 'none':
        return <AdaptiveTypeNone
          titles={validTitles}
          adaptiveData={adaptiveData as AdaptiveDataNone}
          setAdaptiveData={setAdaptiveData}
          sectionsData={sectionsData}
        />;
      case 'correct and incorrect':
        return <AdaptiveTypeCorrectIncorrect
          titles={validTitles}
          adaptiveData={adaptiveData as AdaptiveDataCorrectIncorrect}
          setAdaptiveData={setAdaptiveData}
          sectionsData={sectionsData}
        />
      case 'individual answers':
        return <AdaptiveTypeIndividualAnswers
          titles={validTitles}
          sectionContent={sectionContent}
          adaptiveData={adaptiveData as AdaptiveDataIndividualAnswers}
          setAdaptiveData={setAdaptiveData}
          sectionsData={sectionsData}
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
        Next Section
      </Typography>
      {getNextSection()}
    </>
  )
}

export default AdaptiveDropdowns;