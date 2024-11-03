import { ClassroomSummary, TutorialSummary } from '@/types';
import { Box, Button, FormControl, InputLabel, MenuItem, Modal, Select, Typography } from '@mui/material';
import axios from 'axios';

import config from '@/src/config.json';
import { useEffect, useState } from 'react';
import { fetchUnarchivedClassrooms } from '@/src/fetchHelpers';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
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
  const [targetClassroom, setTargetClassroom] = useState<string>("");
  const [userClassrooms, setUserClassrooms] = useState<ClassroomSummary[]>([]);

  useEffect(() => {
    fetchUnarchivedClassrooms(setUserClassrooms);
  }, []);

  const duplicateTutorial = async (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    if (targetClassroom === "") return;
    try {
      // TODO: add API call for duplicating classroom
      const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      const body = {
        classroom_id: targetClassroom
      };

      await axios.post(`${config.BASE_URL}/api/tutorial/${tutorial.tutorial_id}/duplicate`, body, auth);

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
        <Typography variant="h6">
          Copy {tutorial.title} into
        </Typography>
        <FormControl fullWidth>
          <InputLabel>Classroom</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={targetClassroom}
            label="Classroom"
            onChange={(e) => setTargetClassroom(e.target.value)}
          >
            { userClassrooms.map(c =>
                <MenuItem key={c.classroom_id} value={c.classroom_id}>
                  {c.code} {c.name} {c.term}
                </MenuItem>
              )
            }
          </Select>
        </FormControl>
        <Box
          sx={{
            paddingTop: 3,
            display: 'flex',
            justifyContent: 'end',
            gap: 2
          }}
        >
          <Button variant="outlined" onClick={closeModal}>Cancel</Button>
          <Button
            variant="contained"
            onClick={duplicateTutorial}
          >
            Duplicate
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default TutorialDuplicateModal;