"use client";

import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import { Classroom } from "@/types";
import Navbar from "@/src/components/navbar/Navbar";
import ClassroomAddModal from "@/src/components/classroompage/ClassroomAddModal";

export default function Page({ }: {
    params: { classroomId: string };
}) {
  // TODO: replace with api call using classroom id
  const classroom: Classroom = {
    "_id": "1",
    "educators": [1, 2],
    "course_code": "CHEM1001",
    "name": "Introductory Chemistry",
    "term": "24T3",
    "instructor_code": "XY27GH",
    "join_code": "29GHI",
    "tutorials": [1, 2, 3, 4],
    "students": [1, 2, 3, 4, 5, 6],
    "colour": "#5E87D8",
    "archived": false
  }

  const [tab, setTab] = useState("Tutorials");
  const handleChangeTab = (_: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  return (
    <Box
      sx={{
        backgroundColor: '#F3F5FA',
        minHeight: '100vh' ,
      }}
    >
      <Box sx={{ backgroundColor: 'white' }}>
        <Navbar openAddModal={() => {}} />
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Tutorials" value="Tutorials" />
          <Tab label="Members" value="Members" />
        </Tabs>
      </Box>
        {tab == "Tutorials"
          ? <TutorialsTabPanel classroom={classroom} />
          : <MembersTabPanel classroom={classroom}/>}
    </Box>
  );
}