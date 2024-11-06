import { Box, Paper, Tab, Tabs, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import SummaryTabPanel from "./SummaryTabPanel";
import IndividualTabPanel from "./IndividualTabPanel";
import { fetchNumSubmissions } from "@/src/helpers/apiHelpers";
import { usePathname } from "next/navigation";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  paddingBottom: 0,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

/**
 * A tab panel for displaying tutorial analytics
 */
const AnalyticsTabPanel: React.FC<{
  tutorialId: string;
}> = ({ tutorialId }) => {
  const [tab, setTab] = useState("Summary");
  const [submissions, setSubmissions] = useState<number>();
  const pathnameList = usePathname().split("/");

  useEffect(() => {
    const classroomId = pathnameList[pathnameList.indexOf("classroom") + 1];
    fetchNumSubmissions(classroomId, tutorialId, setSubmissions);
  }, [tutorialId]);

  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Paper sx={style}>
        <Typography variant="h5">
          {submissions &&
            `${submissions} ${
              submissions === 1 ? "submission" : "submissions"
            }`}
        </Typography>
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Summary" value="Summary" />
          <Tab label="Individual" value="Individual" />
        </Tabs>
      </Paper>
      {tab == "Summary" ? (
        <SummaryTabPanel tutorialId={tutorialId} />
      ) : (
        <IndividualTabPanel tutorialId={tutorialId} />
      )}
    </Box>
  );
};

export default AnalyticsTabPanel;
