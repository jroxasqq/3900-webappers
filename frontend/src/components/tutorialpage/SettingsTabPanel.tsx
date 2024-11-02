import { Tutorial, TutorialRequest } from "@/types";
import { Box, Button, FormControlLabel, FormLabel, Paper, Radio, RadioGroup, Typography } from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs, { Dayjs } from 'dayjs';
import { SetStateAction, useEffect, useState } from "react";
import { MuiColorInput } from "mui-color-input";
import RegexTextField from "../RegexTextField";
import OpenConfirmModal from "./OpenConfirmModal";
import { editTutorial } from "@/src/fetchHelpers";

// A tab panel that displays a tutorial's settings form
const SettingsTabPanel: React.FC<{
  tutorial: Tutorial,
  setTutorial: (_: Tutorial) => void,
}> = ({ tutorial, setTutorial }) => {
  const tutorialId = tutorial._id;

  const releaseDayjs = dayjs(tutorial.release_date);
  const deadlineDayjs = dayjs(tutorial.deadline);
  const hasOpenedDayjs = dayjs(tutorial.has_opened);

  // form inputs
  const [title, setTitle] = useState(tutorial.title);
  const [colour, setColour] = useState(tutorial.colour);
  const [status, setStatus] = useState(tutorial.status);
  const [release, setRelease] = useState<null|Dayjs>(!releaseDayjs.isSame(dayjs(0)) ? releaseDayjs : null);
  const [deadline, setDeadline] = useState<null|Dayjs>(!deadlineDayjs.isSame(dayjs(0)) ? deadlineDayjs: null);
  const [visibility, setVisibility] = useState<string>(tutorial.visibility);
  const [hasOpened, setHasOpened] = useState(hasOpenedDayjs)
  const [isOpen, setIsOpen] = useState(false);

  const getIsOpen = () => {
    const now = dayjs();
    return (
      status === 'open'
      || (status === 'schedule'
        && now.isBefore(deadline)
        && now.isAfter(release)
      )
    );
  };

  useEffect(() => {
    if (getIsOpen()) {
      setIsOpen(true);
      setVisibility('all classroom members');
    } else {
      setIsOpen(false);
      if (visibility === 'all classroom members' && hasOpened.isSame(dayjs(0))) {
        console.log("hello");
        setVisibility('only me')
      };
    };
  }, [status]); 

  // error states for input
  const [titleError, setTitleError] = useState(false);
  const [datesError, setDatesError] = useState(false);

  // open confirmation modal controls
  const [confirmOpen, setConfirmOpen] = useState(false);


  // check valid dates when release and deadline change
  useEffect(() => {
    checkDatesError();
  }, [release, deadline])

  const checkDatesError = () => {
    if (status === "schedule" && (release === null || deadline === null)) {
      setDatesError(true);
      return true;
    } else {
      setDatesError(false);
      return false;
    }
  }

  // confirm valid changes and ask for confirmation when trying to open
  const confirmChanges = () => {
    if (!checkDatesError() && status != "schedule") {
      setRelease(null);
      setDeadline(null);
    }
    
    if (status === "open") {
      // has_opened
      setConfirmOpen(true);
    } else if (hasOpened.isSame(dayjs(0))){
      saveChanges(dayjs(0));
    } else {
      saveChanges(null);
    }
  }

  // API call to save changes
  const saveChanges = (has_opened: Dayjs | null) => {
    const body: Partial<TutorialRequest> = {
      title,
      deadline: deadline ?? dayjs(0),
      release_date: release ?? dayjs(0),
      status,
      visibility,
      colour,
    }
    if (has_opened) {
      body.has_opened = has_opened;
      setHasOpened(has_opened);
    }
    console.log(body);
    editTutorial(tutorialId, body);
    setTutorial({ ...tutorial, ...body } as Tutorial);
  }


  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      { confirmOpen &&
        <OpenConfirmModal 
          open={confirmOpen}
          closeModal={() => setConfirmOpen(false)}
          saveChanges={saveChanges}
        />
      }
      <Paper
        sx={{
          width: "45vw",
          marginTop: 1,
          padding: 4,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography variant="h5">Tutorial Settings</Typography>
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}>
            <Box sx={{ display: "flex", flexDirection: "column", maxWidth: 300, gap: 1 }}>
              <FormLabel>Tutorial Title</FormLabel>
              <RegexTextField
                label=""
                value={title}
                setValue={setTitle}
                error={titleError}
                setError={setTitleError}
                regex={/\S/} //check if string is not just whitespace
                helperText=""
                errorText="Enter a title."
              />
            </Box>
            <Box>
              <FormLabel>Status </FormLabel>
              {!hasOpened.isSame(dayjs(0)) &&
                <Typography variant="caption" >
                  (tutorial has been previously released and is visible to everyone)
                </Typography>
              }
              <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                name="radio-buttons-group"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <FormControlLabel value="open" control={<Radio />} label="Open" />
                <FormControlLabel value="closed" control={<Radio />} label="Closed" />
                <FormControlLabel value="schedule" control={<Radio />} label="Schedule deadline and release" />
                { status == "schedule" &&
                  <Box>
                    <Box sx={{ display: 'flex', gap: 2, paddingTop: 1 }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                          label='Release'
                          minDateTime={dayjs()}
                          onChange={(date: SetStateAction<dayjs.Dayjs | null>) => setRelease(date)}
                          value={release}
                          
                        />
                        <DateTimePicker
                          label='Deadline'
                          minDateTime={release ? dayjs(release) : dayjs()}
                          onChange={(date: SetStateAction<dayjs.Dayjs | null>) => setDeadline(date)}
                          value={deadline}
                        />
                      </LocalizationProvider>
                    </Box>
                    {datesError &&
                        <Typography variant="caption" color="error">
                          Enter release and schedule dates.
                        </Typography>
                      }
                  </Box>
                }
              </RadioGroup>
            </Box>
            {(!isOpen && hasOpened.isSame(dayjs(0))) &&
              <Box>
                <FormLabel>Visibility</FormLabel>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  name="radio-buttons-group"
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                >
                  <FormControlLabel value="only me" control={<Radio />} label="Only me" />
                  <FormControlLabel value="only instructors" control={<Radio />} label="Only instructors" />
                </RadioGroup>
              </Box>
            }
            <Box sx={{ display: "flex", flexDirection: "column", maxWidth: 300, gap: 1 }}>
              <FormLabel>Card Colour</FormLabel>
              <MuiColorInput format="hex" value={colour} onChange={(hex) => setColour(hex)} />
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignSelf: 'end',
                gap: 2
              }}
            >
              <Button variant="outlined">Cancel</Button>
              <Button
                variant="contained"
                onClick={confirmChanges}
                disabled={datesError}
              >
                Save Changes
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default SettingsTabPanel;
