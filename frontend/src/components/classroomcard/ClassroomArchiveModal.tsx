import { ClassroomSummary } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";
import { editClassroom } from "@/src/helpers/apiHelpers";
import { useAppContext } from "@/src/context";
import { modalStyle } from "@/src/styles";

/**
 * A modal for classroom archive confirmation
 */
const ClassroomArchiveModal: React.FC<{
  classroom: ClassroomSummary;
  open: boolean;
  closeModal: () => void;
}> = ({ classroom, open, closeModal }) => {
  const { classrooms, setClassrooms } = useAppContext();
  const archiveClassroom = async () => {
    editClassroom(
      classroom.classroom_id,
      { archived: true },
      classroom,
      classrooms,
      setClassrooms
    );
    closeModal();
  };

  return (
    <Modal open={open} onClose={closeModal}>
      <Box sx={modalStyle}>
        <Typography variant="h5">Archive this classroom?</Typography>
        <br />
        <Typography variant="subtitle1">
          Are you sure you want to archive
          <br />
          {classroom.code} {classroom.name} - {classroom.term}?
        </Typography>
        <br />
        <Typography variant="subtitle1">
          This action is reversible but it will archive the classroom for all
          its members.
        </Typography>
        <br />
        <Box
          sx={{
            display: "flex",
            justifyContent: "end",
            gap: 2,
          }}
        >
          <Button variant="outlined" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="contained" onClick={archiveClassroom}>
            Archive
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default ClassroomArchiveModal;
