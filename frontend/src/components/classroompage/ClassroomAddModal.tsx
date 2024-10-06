import { useState } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";
import RegexTextField from "../RegexTextField";
import ClassroomCreateModal from "./ClassroomCreateModal";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  paddingTop: 3,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

// A modal for classroom joining or creating
const ClassroomArchiveModal: React.FC<{
  open: boolean;
  closeModal: () => void;
}> = ({ open, closeModal }) => {
  const [joinCode, setJoinCode] = useState("");
  const [joinCodeError, setJoinCodeError] = useState(false);

  const joinClassroom = () => {
    // TODO: make API call to join classroom
  };

  const [createOpen, setCreateOpen] = useState(false);

  const openCreateForm = () => {
    setCreateOpen(true);
    closeModal();
  };

  // TODO: get user from local storage to see if they are a student, if they are, change menu accordingly
  const role = "educator";

  return (
    <Box>
      <Modal
        open={open}
        onClose={closeModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h5">Join a classroom</Typography>
          <RegexTextField
            label="Join Code"
            value={joinCode}
            setValue={(value) => setJoinCode(value.toUpperCase())}
            error={joinCodeError}
            setError={setJoinCodeError}
            regex={/^[A-Z0-9]{6}$/}
            helperText=""
            errorText="Must be 6 characters"
          />
          <Button
            variant="contained"
            disabled={joinCodeError}
            onClick={joinClassroom}
          >
            Join
          </Button>

          {role === "educator" && (
            <>
              <Typography variant="subtitle1" sx={{ textAlign: "center" }}>
                or create a new one
              </Typography>
              <Button variant="contained" onClick={openCreateForm}>
                Create
              </Button>
            </>
          )}
        </Box>
      </Modal>
      <ClassroomCreateModal
        open={createOpen}
        closeModal={() => setCreateOpen(false)}
      />
    </Box>
  );
};

export default ClassroomArchiveModal;
