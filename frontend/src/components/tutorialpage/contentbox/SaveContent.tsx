import { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material'
import {
  AdaptiveData,
  AdaptiveDataCorrectIncorrect,
  AdaptiveDataIndividualAnswers,
  AdaptiveDataNone,
  SectionsData
} from '@/types';

const SaveContent = ({
  selected,
  contentId,
  sectionType,
  sectionContent,
  adaptiveData,
  sectionsData,
  setSectionsData
}: {
  selected: string,
  contentId: string,
  sectionType: string,
  sectionContent: Object,
  adaptiveData: AdaptiveData,
  sectionsData: SectionsData,
  setSectionsData: Function
}) => {
  const [savedMessage, setSavedMessage] = useState("");

  // Adaptive data stores array of titles, convert these titles to content ids.
  const updatedAdaptiveData = () => {
    if (adaptiveData.type === 'none') {
      const data = adaptiveData as AdaptiveDataNone;
      return {
        type: 'none',
        on_next: (data.on_next !== 'End') ? sectionsData[data.on_next].contentId : null
      };
    } else if (adaptiveData.type === 'correct and incorrect') {
      const data = adaptiveData as AdaptiveDataCorrectIncorrect;
      return {
        type: 'correct and incorrect',
        correct: (data.correct !== 'End') ? sectionsData[data.correct].contentId : null,
        incorrect: (data.incorrect !== 'End') ? sectionsData[data.incorrect].contentId : null,
        attempts: data.attempts
      }
    } else if (adaptiveData.type === 'individual answers') {
      const data = adaptiveData as AdaptiveDataIndividualAnswers;
      const newPathways = { ...data.pathways };
      for (const option of Object.keys(newPathways)) {
        newPathways[option] = (newPathways[option] !== 'End') ? sectionsData[option].contentId : 'End';
      }
      return {
        type: 'individual answers',
        pathways: newPathways,
        attempts: data.attempts
      }
    }
  };

  const handleSave = () => {
    const newSection = {
      [selected]: {
        contentId,
        sectionType,
        sectionContent,
        adaptiveData
      }
    };
    setSectionsData({ ...sectionsData, ...newSection });

    // For backend, replace adaptive data titles with content ids.
    setSavedMessage('Changes saved');
  };

  useEffect(() => {
    setSavedMessage('Unsaved changes (ignore if no changes were made)');
  }, [sectionType, sectionContent, adaptiveData]);

  return (
    <Box sx={{
      marginTop: '2em',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '1em'
    }}>
      <Button
        sx={{
          width: 'fit-content',
        }}
        variant='contained'
        onClick={handleSave}
      >
        Save
      </Button>
      <Typography sx={{ color: (savedMessage === 'Changes saved') ? 'green' : 'red' }}>
        {savedMessage}
      </Typography>
    </Box>
  )
}

export default SaveContent;