"use client";

import { useEffect, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import TutorialsTabPanel from "@/src/components/classroompage/TutorialsTabPanel";
import MembersTabPanel from "@/src/components/classroompage/MembersTabPanel";
import { Classroom } from "@/types";
import Navbar from "@/src/components/navbar/Navbar";
import { fetchClassroom } from "@/src/fetchHelpers";
import { useRouter } from "next/navigation";
import axios from "axios";

import config from "@/src/config.json";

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

  const handleInitialiseTutorial = async () => {
    const token = localStorage.getItem('token');
    const auth = { headers: { Authorization: `Bearer ${token}` } };

    const tutorialBody = {
      title: 'Untitled Tutorial',
      description: 'This is a default tutorial',
      deadline: (Date.now() + 6.048e+8 * 365), // Deadline is defaulted to a ~year in the future.
      release_date: Date.now(),
      status: 'closed',
      visibility: 'Only me'
    };

    const contentBody = {
      type: 'multiple choice',
      title: 'Untitled Section',
      question: '',
      options: ['Option 1'],
      correct_answer: 'Option 1',
      adaptive_pathway: {
        type: null,
        on_next: null
      }
    };

    try {
      // Create an empty tutorial in the backend.
      type resType = { data: { tutorial_id: string, message: string } };
      const res: resType = await axios.post(`${config.BASE_URL}/api/classrooms/${params.classroomid}/tutorials`, tutorialBody, auth);

      // Add the default content to the tutorial
      await axios.post(`${config.BASE_URL}/api/tutorial/${res.data.tutorial_id}/content?section=0`, contentBody, auth);

      router.push(`./${params.classroomid}/tutorial/${res.data.tutorial_id}/create`);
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
}
