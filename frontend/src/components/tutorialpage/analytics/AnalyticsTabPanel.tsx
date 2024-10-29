import { Box, Paper, Tab, Tabs, Typography } from "@mui/material"
import { useState } from "react";
import SummaryTabPanel from "./SummaryTabPanel";
import IndividualTabPanel from "./IndividualTabPanel";

const AnalyticsTabPanel = () => {

  const [tab, setTab] = useState("Summary");

  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Paper
        sx={{
          width: "80vw",
          marginTop: 1,
          padding: 4,
          paddingBottom: 0,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Typography variant="h5">
          {/* TO DO: add number of responses */}
          194 responses
        </Typography>
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Summary" value="Summary" />
          <Tab label="Individual" value="Individual" />
        </Tabs>
      </Paper>
      {tab == "Summary" ?
        <SummaryTabPanel />
      :
        <IndividualTabPanel />
      }
    </Box>
  )
}

export default AnalyticsTabPanel;