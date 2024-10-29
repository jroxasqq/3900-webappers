import React from 'react';
import { Button } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import axios from 'axios';

interface NextSectionButtonProps {
  tutorialId: string;
  contentId: string;
  onNextSection: (nextContentId: Order) => void;
}

export const NextSectionButton: React.FC<NextSectionButtonProps> = ({ tutorialId, contentId, onNextSection }) => {
  const handleClick = async () => {
    console.log("you clicked nextsectiobutton")
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `/api/tutorial/${tutorialId}/content/${contentId}/response`,
        { /* Include response data if applicable */ },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const nextContentId = response.data.next_id;
      onNextSection(nextContentId); // Call the callback with the next ID
    } catch (error) {
      console.error('Error fetching next section:', error);
    }
  };

  return (
    <Button variant="contained" sx={{ backgroundColor: "#8d5dd7", my: "16px"}} onClick={handleClick}>
      <NavigateNextIcon />
    </Button>
  );
};
