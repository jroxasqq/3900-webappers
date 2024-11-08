"use client";

import { useState } from "react";
import { Box, Tab, Tabs } from "@mui/material";

import Navbar from "@/src/components/navbar/Navbar";
import CreateContentTabPanel from "@/src/components/tutorialpage/CreateContentTabPanel";
import SettingsTabPanel from "@/src/components/tutorialpage/SettingsTabPanel";
import AnalyticsTabPanel from "@/src/components/tutorialpage/analytics/AnalyticsTabPanel";
import { Tutorial } from "@/types";
import { useEffect } from "react";
import { fetchTutorial } from "@/src/helpers/apiHelpers";

/**
 * A page for educators to edit tutorial content settings and view analytics.
 */
const CreateTutorial = ({ params }: { params: { tutorialid: string } }) => {
  const [tab, setTab] = useState("Content");
  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  const [tutorial, setTutorial] = useState<Tutorial | null>(null);

  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
  }, [params.tutorialid]);

  return (
    tutorial && (
      <Box
        sx={{
          backgroundColor: "#F3F5FA",
          minHeight: "100vh",
        }}
      >
        <Box sx={{ backgroundColor: "white" }}>
          <Navbar
            openPlusModal={() => {}}
            headerText={tutorial.title}
            hasPlus={false}
          />
          <Tabs value={tab} onChange={handleChangeTab} centered>
            <Tab label="Content" value="Content" />
            <Tab label="Settings" value="Settings" />
            <Tab label="Data" value="Data" />
          </Tabs>
        </Box>
        {tab == "Content" ? (
          <CreateContentTabPanel tutorial={tutorial} />
        ) : tab == "Settings" ? (
          <SettingsTabPanel tutorial={tutorial} setTutorial={setTutorial} />
        ) : (
          <AnalyticsTabPanel tutorialId={params.tutorialid} />
        )}
      </Box>
    )
  );
};

export default CreateTutorial;
