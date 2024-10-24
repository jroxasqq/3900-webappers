import { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material'
import { AdaptiveData, SectionsData } from '@/types';

const SaveContent = ({
  selected,
  sectionType,
  sectionContent,
  adaptiveData,
  sectionsData,
  setSectionsData
}: {
  selected: string,
  sectionType: string,
  sectionContent: Object,
  adaptiveData: AdaptiveData,
  sectionsData: SectionsData,
  setSectionsData: Function
}) => {
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = () => {
    const newSection = {
      [selected]: {
        sectionType,
        sectionContent,
        adaptiveData
      }
    };
    setSectionsData({ ...sectionsData, ...newSection });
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