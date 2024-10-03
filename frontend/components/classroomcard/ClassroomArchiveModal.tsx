import { ClassroomSummary } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";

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

const ClassroomArchiveModal: React.FC<{
  classroom: ClassroomSummary,
  open: boolean,
  closeModal: () => void,
}> = ({ classroom, open, closeModal }) => {
  const archiveClassroom = () => {
    //make api call
    classroom.archived = true; // replace with api call and set state in context or use router.refresh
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
        <Typography variant="h5" component="h2">
          Archive this classroom?
        </Typography>
        <br/>
        <Typography variant="subtitle1" component="h2">
          Are you sure you want to archive
          <br/>
          {classroom.course_code} {classroom.name} - {classroom.term}?
        </Typography>
        <br/>
        <Typography variant="subtitle1" component="h2">
          This action is reversible but it will archive the classroom for all its members.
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
            onClick={archiveClassroom}
          >
            Archive
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default ClassroomArchiveModal