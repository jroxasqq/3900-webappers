import { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material'
import axios from 'axios';

import { AdaptiveData, SectionsData } from '@/types';
import config from '@/src/config.json';
import { fetchContent } from '@/src/fetchHelpers';

const SaveContent = ({
  tutorialId,
  selected,
  sectionTitle,
  sectionType,
  sectionContent,
  adaptiveData,
  sectionsData,
  setSectionsData
}: {
  tutorialId: string,
  selected: string,
  sectionTitle: string,
  sectionType: string,
  sectionContent: Object,
  adaptiveData: AdaptiveData,
  sectionsData: SectionsData,
  setSectionsData: Function
}) => {
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = async () => {
    try {
      const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

      const body = {
        type: sectionType,
        title: sectionTitle,
        ...sectionContent,
        adaptive_pathway: adaptiveData
      };

      console.log(body);

      // Update content data in the backend.
      await axios.put(`${config.BASE_URL}/api/tutorial/${tutorialId}/content/${selected}`, body, auth);

      fetchContent(tutorialId, setSectionsData);
    } catch (error) {
      console.log(error);
    }
    setSavedMessage('Changes saved');
  };

  useEffect(() => {
    setSavedMessage('Any changes made are unsaved');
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