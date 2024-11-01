import { TutorialSummary } from '@/types';
import { Box, Button, Modal, Typography } from '@mui/material';
import axios from 'axios';

import config from '@/src/config.json';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const TutorialDuplicateModal = ({
  tutorial,
  open,
  closeModal
}: {
  tutorial: TutorialSummary,
  open: boolean,
  closeModal: () => void
}) => {
  // have a list of classroom ids to duplicate into
  // can duplicate each tutorial into multiple classrooms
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
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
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

export default TutorialDuplicateModal;