import { useEffect, useState } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";
import RegexTextField from "../RegexTextField";
import ClassroomCreateModal from "./ClassroomCreateModal";
import axios from "axios";
import config from "@/src/config.json";
import { useAppContext } from "@/src/context";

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
  const { setClassrooms } = useAppContext();
  const [joinCode, setJoinCode] = useState("");
  const [joinCodeError, setJoinCodeError] = useState(false);
  const [user, setUser] = useState({
    user_id: "",
    name: "",
    email: "",
    role: "",
  });

  // This is copied from Navbar. Improve for code reusability but this is here to avoid any merge conflicts and further discussion
  // on how we want to store shared fetchers.
  useEffect(() => {
    // fetch user info for modal
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);

  const joinClassroom = async () => {
    try {
      const token = localStorage.getItem('token');

      await axios.put(`${config.BASE_URL}/api/classrooms/join`, {
        join_code: joinCode,
      }, {
        headers: { Authorization: `Bearer ${token}`}
      });

      // Update classroom context.
      const userId = localStorage.getItem('userId');
    
      const res = await axios.get(`${config.BASE_URL}/api/users/${userId}/classrooms`);
      setClassrooms(res.data);

      setJoinCode("");
      closeModal();

    } catch (error) {
      console.log(error);
    }
  };

  const [createOpen, setCreateOpen] = useState(false);

  const openCreateForm = () => {
    setCreateOpen(true);
    closeModal();
  };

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

          {user.role === "educator" && (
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
