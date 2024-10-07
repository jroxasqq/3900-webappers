import React, { useEffect, useState } from 'react'
import { Box, Button, FormControl, Modal, Typography } from '@mui/material'
import { MuiColorInput } from 'mui-color-input'
import RegexTextField from '../RegexTextField';
import axios from 'axios';
import config from '@/src/config.json';
import { useAppContext } from '@/src/context';
import { ClassroomSummary } from '@/types';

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

// A create form for classrooms
const ClassroomCreateModal: React.FC<{
  open: boolean,
  closeModal: () => void,
}> = ({ open, closeModal }) => {
  const { classrooms, setClassrooms } = useAppContext();

  const [courseCode, setCourseCode] = useState("");
  const [courseCodeError, setCourseCodeError] = useState(false);

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);

  const [term, setTerm] = useState("");
  const [termError, setTermError] = useState(false);

  const [colour, setColour] = useState("#FFFFFF");

  const [emptyForm, setEmptyForm] = useState(true);

  useEffect(() => {
    if (courseCode.length !== 0 && name.length !== 0 && term.length !== 0 ) {
      setEmptyForm(false);
    }
  }, [courseCode, name, term]);

  const createClassroom = async () => {
    const body = { course_code: courseCode, name, term, colour };
    const token = localStorage.getItem('token');
    
    // reset fields
    setCourseCode("");
    setName("");
    setTerm("");
    setColour("#FFFFFF");

    try {
      const res = await axios.post(`${config.BASE_URL}/api/classroom`, body, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const newClassroom: ClassroomSummary = {
        classroom_id: res.data.classroom_id,
        code: courseCode,
        name,
        term,
        colour,
        archived: false
      }
      setClassrooms([...classrooms, newClassroom]);

    } catch (error) {
      console.log(error);
    }
    closeModal();
  }

  return (
      // TODO: redirect to log in if user not logged in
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
                helperText="e.g. Introductory Chemistry"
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
                  disabled={emptyForm || courseCodeError || nameError || termError}
                  onClick={createClassroom}
                >
                  Create
                </Button>
              </Box>
            </Box>
          </FormControl>
        </Box>
      </Modal>
  )
}

export default ClassroomCreateModal