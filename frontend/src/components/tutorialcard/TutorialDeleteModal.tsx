import { TutorialSummary } from '@/types';
import { Box, Button, Modal, Typography } from '@mui/material';
import axios from 'axios';

import config from '@/src/config.json';
import { modalStyle } from '@/src/styles';

/**
 * A modal for tutorial deletion confirmation
 */
const TutorialDeleteModal = ({
  tutorial,
  open,
  closeModal
}: {
  tutorial: TutorialSummary,
  open: boolean,
  closeModal: () => void
}) => {
  const deleteTutorial = async (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();

    try {
      const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      await axios.delete(`${config.BASE_URL}/api/tutorials/${tutorial.tutorial_id}`, auth);
      closeModal();

      // Reload the page.
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={closeModal}
    >
      <Box sx={modalStyle}>
        <Typography variant="h5">
          Delete this tutorial?
        </Typography>
        <br />
        <Typography variant="subtitle1">
          Are you sure you want to delete
          <br />
          {tutorial.title}
        </Typography>
        <br />
        <Typography variant="subtitle1">
          This action cannot be undone.
        </Typography>
        <br />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            gap: 2
          }}
        >
          <Button variant="outlined" onClick={closeModal}>Cancel</Button>
          <Button
            variant="contained"
            onClick={deleteTutorial}
            color="error"
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default TutorialDeleteModal