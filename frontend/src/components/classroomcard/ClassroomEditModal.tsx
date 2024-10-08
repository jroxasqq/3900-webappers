import React, { useState } from 'react'
import { Box, Button, FormControl, Modal, Typography } from '@mui/material'
import { MuiColorInput } from 'mui-color-input'
import { ClassroomSummary } from '@/types'
import RegexTextField from '../RegexTextField';
import { useAppContext } from '@/src/context';
import axios from 'axios';
import config from '@/src/config.json';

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

// An edit form for classrooms
const ClassroomEditModal: React.FC<{
  classroom: ClassroomSummary,
  open: boolean,
  closeModal: () => void,
}> = ({ classroom, open, closeModal }) => {
  const { classrooms, setClassrooms } = useAppContext();

  const [courseCode, setCourseCode] = useState(classroom.code);
  const [courseCodeError, setCourseCodeError] = useState(false);

  const [name, setName] = useState(classroom.name);
  const [nameError, setNameError] = useState(false);

  const [term, setTerm] = useState(classroom.term);
  const [termError, setTermError] = useState(false);

  const [colour, setColour] = useState(classroom.colour);



  const saveChanges = async () => {
    try {
      const token = localStorage.getItem('token');

      await axios.put(`${config.BASE_URL}/api/classroom/${classroom.classroom_id}`, {
        course_code: courseCode,
        name,
        term,
        colour
      }, {
        headers: { Authorization: `Bearer ${token}`}
      });

      // Update classroom context.
      classroom.code = courseCode;
      classroom.name = name;
      classroom.term = term;
      classroom.colour = colour;
      setClassrooms([...classrooms]);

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
          Edit classroom
          </Typography>
          <FormControl>
            <Box
              sx={{
                paddingTop: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                width: 325,
              }}
            >
              <RegexTextField
                label="Course Code"
                value={courseCode}
                setValue={setCourseCode}
                error={courseCodeError}
                setError={setCourseCodeError}
                regex={/^[A-Z]{4}[0-9]{4}$/}
                helperText="e.g. CHEM1001"
                errorText="Enter a valid course code (e.g. CHEM1001)"
              />
              <RegexTextField
                label="Name"
                value={name}
                setValue={setName}
                error={nameError}
                setError={setNameError}
                regex={/\S/} //check if string is not just whitespace
                helperText=""
                errorText="Must contain non-whitespace characters"
              />
              <RegexTextField
                label="Term"
                value={term}
                setValue={setTerm}
                error={termError}
                setError={setTermError}
                regex={/^[0-9]{2}T[1-3]$/}
                helperText="e.g. 23T2"
                errorText="Enter a valid term (e.g. 23T2)"
              />
              <MuiColorInput format="hex" value={colour} onChange={(hex) => setColour(hex)} />
              <Box
                sx={{
                  display: 'flex',
                  alignSelf: 'end',
                  gap: 2
                }}
              >
                <Button variant="outlined" onClick={closeModal}>Cancel</Button>
                <Button 
                  variant="contained"
                  disabled={courseCodeError || nameError || termError}
                  onClick={saveChanges}
                >
                  Save Changes
                </Button>
              </Box>
            </Box>
          </FormControl>
        </Box>
      </Modal>
  )
}

export default ClassroomEditModal