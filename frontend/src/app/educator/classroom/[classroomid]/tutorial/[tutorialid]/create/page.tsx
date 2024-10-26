"use client"

import { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';

import Navbar from '@/src/components/navbar/Navbar';
import CreateContentTabPanel from '@/src/components/tutorialpage/CreateContentTabPanel';
import SettingsTabPanel from '@/src/components/tutorialpage/SettingsTabPanel';
import AnalyticsTabPanel from '@/src/components/tutorialpage/AnalyticsTabPanel';
import dayjs from 'dayjs';
import { TutorialSummary } from '@/types';

const CreateTutorial = ({ params }: { params: { tutorialid: string } }) => {
  const [tab, setTab] = useState("Content");
  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  const [tutorial, setTutorial] = useState<TutorialSummary>({
      tutorial_id: "1",
      title: "Week 1 Preparation",
      status: "open",
      submissions: [1],
      colour: "#5E87D8",
      deadline: dayjs(0),
      release_date: dayjs(0),
      visibility: "only me",
  })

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
        <CreateContentTabPanel tutorialId={params.tutorialid} />
      ) : (tab == "Settings") ? (
        <SettingsTabPanel tutorial={tutorial} setTutorial={setTutorial}/>
      ) : (
        <AnalyticsTabPanel />
      )}
    </Box>
  )
}

export default CreateTutorial;