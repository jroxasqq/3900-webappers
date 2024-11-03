import { Box, Paper, Tab, Tabs, Typography } from "@mui/material"
import { useState } from "react";
import SummaryTabPanel from "./SummaryTabPanel";
import IndividualTabPanel from "./IndividualTabPanel";
import { Tutorial } from "@/types";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

const AnalyticsTabPanel: React.FC<{
  tutorialId: string,
}> = ({ tutorialId }) => {
  const [tab, setTab] = useState("Summary");

  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Paper sx={style}>
        <Typography variant="h5">
          {/* TO DO: add number of responses */}
          194 submissions
        </Typography>
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Summary" value="Summary" />
          <Tab label="Individual" value="Individual" />
        </Tabs>
      </Paper>
      {tab == "Summary" ?
        <SummaryTabPanel tutorialId={tutorialId} />
      :
        <IndividualTabPanel tutorialId={tutorialId} />
      }
    </Box>
  )
}

export default AnalyticsTabPanel;