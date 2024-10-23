"use client";

import { useEffect, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import { Classroom } from "@/types";
import Navbar from "@/src/components/navbar/Navbar";
import { fetchClassroom } from "@/src/fetchHelpers";
import { useRouter } from "next/navigation";

export default function Page({ params }: { params: { classroomid: string } }) {
  const router = useRouter();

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
          openPlusModal={() => router.push(`./${params.classroomid}/tutorial/create`)}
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
