"use client";

import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import Navbar from "@/src/components/navbar/Navbar";
import { Classroom } from "@/types";
import { Box, Tab, Tabs } from "@mui/material";
import axios from "axios";
import config from "@/src/config.json";
import React, { useEffect, useState } from "react";

export default function Page({ params }: { params: { classroomid: string } }) {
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

  useEffect(() => {
    const fetchClassroom = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${config.BASE_URL}/api/classroom/${params.classroomid}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setClassroom(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchClassroom();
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
}
