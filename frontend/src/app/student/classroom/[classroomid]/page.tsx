"use client";

import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import Navbar from "@/src/components/navbar/Navbar";
import { Classroom } from "@/types";
import { Box, Tab, Tabs } from "@mui/material";
import React, { useEffect, useState } from "react";
import { fetchClassroom } from "@/src/helpers/apiHelpers";

/**
 * Student Classroom Page
 * - Page for specific classroom
 * - Used to access tutorials created by educators
 */
const StudentClassroomPage = ({
  params,
}: {
  params: { classroomid: string };
}) => {
  const [classroom, setClassroom] = useState<Classroom>({
    _id: "",
    educators: [],
    course_code: "",
    name: "",
    term: "",
    instructor_code: "",
    join_code: "",
    tutorials: [],
    students: [],
    colour: "",
    archived: false,
  });

  // Fetch classroom obj for classroom specific information rendering
  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  const [tab, setTab] = useState("Tutorials");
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
          openPlusModal={() => {}}
          headerText={`${classroom.course_code} ${classroom.name} ${classroom.term}`}
        />
        <Tabs value={tab} onChange={handleChangeTab} centered>
          <Tab label="Tutorials" value="Tutorials" />
          <Tab label="Members" value="Members" />
        </Tabs>
      </Box>
      {tab == "Tutorials" ? (
        <TutorialsTabPanel classroom={classroom} />
      ) : (
        <MembersTabPanel classroom={classroom} />
      )}
    </Box>
  );
};

export default StudentClassroomPage;
