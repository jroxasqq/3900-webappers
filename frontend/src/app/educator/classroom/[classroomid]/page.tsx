"use client";

import { useEffect, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import { Classroom } from "@/types";
import Navbar from "@/src/components/navbar/Navbar";
import { fetchClassroom } from "@/src/helpers/apiHelpers";
import { useRouter } from "next/navigation";
import axios from "axios";
import dayjs from "dayjs";

import config from "@/src/config.json";

/**
 * A page for an educator to view a specific classroom's tutorials and members.
 */
const EducatorClassroomPage = ({
  params,
}: {
  params: { classroomid: string };
}) => {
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

  const handleInitialiseTutorial = async () => {
    const token = localStorage.getItem("token");
    const auth = { headers: { Authorization: `Bearer ${token}` } };

    const tutorialBody = {
      title: "Untitled Tutorial",
      description: "This is a default tutorial",
      deadline: dayjs(0),
      release_date: dayjs(0),
      status: "closed",
      visibility: "only me",
      colour: "#6b39ab",
      has_opened: dayjs(0),
    };

    try {
      // Create an empty tutorial in the backend.
      type resType = { data: { tutorial_id: string; message: string } };
      const res: resType = await axios.post(
        `${config.BASE_URL}/api/classrooms/${params.classroomid}/tutorials`,
        tutorialBody,
        auth
      );

      router.push(
        `./${params.classroomid}/tutorial/${res.data.tutorial_id}/create`
      );
    } catch (error) {
      console.log(error);
    }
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
          openPlusModal={handleInitialiseTutorial}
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

export default EducatorClassroomPage;
