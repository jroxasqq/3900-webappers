import { SectionsData, Tutorial, UserStats } from "@/types";
import { Box, IconButton, Paper, Tab, Tabs, Typography } from "@mui/material";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DataGrid, GridColDef, GridRowId } from '@mui/x-data-grid';
import { useEffect, useState } from "react";
import { fetchContent } from "@/src/fetchHelpers";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  gap: 3,
};

const IndividualSubmission: React.FC<{
    student: UserStats,
    back: () => void,
    tutorialId: string,
  }> = ({ student, back, tutorialId }) => {
  const [sectionsData, setSectionsData] = useState({} as SectionsData);

  // Retreive the tutorial questions
  useEffect(() => {
    fetchContent(tutorialId, setSectionsData);
    // TO DO: display answers using student review components
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: 'column', alignItems: "center" }}>
      <Paper sx={ style }>
          <IconButton onClick={back}>
            <ArrowBackIosIcon />
          </IconButton>
        <Box>
          <Typography variant="h5">
          {student.name} - {student.zid}
          </Typography>
          <Typography variant="button">
          {`Score: ${student.score} - Status: ${student.progress_status} - Time Taken: ${student.time}`}
          </Typography>
        </Box>
      </Paper>
    </Box>
  )
}

export default IndividualSubmission;