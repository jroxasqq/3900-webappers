import { modalStyle } from "@/src/styles";
import { Box, Button, Modal, Typography } from "@mui/material";
import dayjs, { Dayjs } from 'dayjs';

/**
 * A confirmation modal for opening tutorials
 */
const OpenConfirmModal: React.FC<{
  open: boolean,
  closeModal: () => void,
  saveChanges: (_: Dayjs) => void,
}> = ({ open, closeModal, saveChanges }) => {
  const openTutorial = async () => {
    saveChanges(dayjs());
    closeModal();
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
    >
      <Box sx={modalStyle}>
        <Typography variant="h5">
          Open this tutorial?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          The tutorial will be visible to all members of the classroom and be opened for submissions.
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          You will no longer be able to edit this tutorial.
        </Typography>
        <br/>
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
            onClick={openTutorial}
          >
            Open
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default OpenConfirmModal