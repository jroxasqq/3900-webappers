"use client"

import { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';

import Navbar from '@/src/components/navbar/Navbar';
import CreateContentTabPanel from '@/src/components/tutorialpage/CreateContentTabPanel';
import SettingsTabPanel from '@/src/components/tutorialpage/SettingsTabPanel';
import AnalyticsTabPanel from '@/src/components/tutorialpage/AnalyticsTabPanel';

const CreateTutorial = ({ params }: { params: { tutorialid: string } }) => {
  const [tab, setTab] = useState("Content");
  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#F3F5FA",
        minHeight: "100vh",
      }}
    >
      <Box sx={{ backgroundColor: "white" }}>
        <Navbar
          openPlusModal={() => { }}
          headerText='Untitled Tutorial'
          hasPlus={false}
        />
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Content" value="Content" />
          <Tab label="Settings" value="Settings" />
          <Tab label="Data" value="Data" />
        </Tabs>
      </Box>
      {tab == "Content" ? (
        <CreateContentTabPanel tutorialId={params.tutorialid} />
      ) : (tab == "Settings") ? (
        <SettingsTabPanel />
      ) : (
        <AnalyticsTabPanel />
      )}
    </Box>
  )
}

export default CreateTutorial;