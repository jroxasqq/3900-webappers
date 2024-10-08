import { useAppContext } from "@/src/context";
import { ClassroomSummary } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";
import axios from "axios";
import config from "@/src/config.json";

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

// A modal for classroom delete confirmation
const ClassroomDeleteModal: React.FC<{
  classroom: ClassroomSummary,
  open: boolean,
  closeModal: () => void,
}> = ({ classroom, open, closeModal }) => {
  const { classrooms, setClassrooms } = useAppContext();

  const deleteClassroom = async () => {
    try {
      // TODO: update api call if needed
      // const token = localStorage.getItem('token');

      // await axios.delete(`${config.BASE_URL}/api/classroom/${classroom.classroom_id}`, {
      //   headers: { Authorization: `Bearer ${token}`}
      // });

      // Update classroom context.
      setClassrooms(classrooms.filter((x: ClassroomSummary) => x.classroom_id !== classroom.classroom_id));

    } catch (error) {
      console.log(error);
    }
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
          Delete this classroom?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          Are you sure you want to delete
          <br/>
          {classroom.code} {classroom.name} - {classroom.term}?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          This action cannot be undone.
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
            onClick={deleteClassroom}
            color="error"
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default ClassroomDeleteModal