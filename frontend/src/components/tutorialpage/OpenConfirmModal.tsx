import { Box, Button, Modal, Typography } from "@mui/material";
import dayjs, { Dayjs } from 'dayjs';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

// A modal for classroom archive confirmation
const OpenConfirmModal: React.FC<{
  open: boolean,
  closeModal: () => void,
  saveChanges: (_: Dayjs) => void,
}> = ({ open, closeModal, saveChanges }) => {
  const openTutorial = async () => {
    saveChanges(dayjs(0));
    closeModal();
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography variant="h5">
          Open this tutorial?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          The tutorial will be visible to all members of the classroom and be opened for submissions.
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          You will no longer be able to edit this tutorial and it will be made visible to all classroom members.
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