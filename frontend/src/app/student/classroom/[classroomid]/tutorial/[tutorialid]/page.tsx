"use client";

import Navbar from "@/src/components/navbar/Navbar";
import ContentBox from "@/src/components/tutorialpage/ContentBox";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import {
  fetchClassroom,
  fetchQuestionContent,
  fetchTutorial,
} from "@/src/fetchHelpers";
import { Classroom, Tutorial } from "@/types";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

/**
 * Student Tutorial Completion Page
 * - Page where students progress and answer tutorials
 */
export default function Page({
  params,
}: {
  params: { classroomid: string; tutorialid: string };
}) {
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [classroom, setClassroom] = useState<Classroom | null>(null);

  const [titles, setTitles] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("");
  // const [sectionTitle, setSectionTitle] = useState<string>("");
  // const [sectionType, setSectionType] = useState<string>("");
  // const [sectionContent, setSectionContent] = useState({});
  // const [adaptiveData, setAdaptiveData] = useState({} as AdaptiveData);
  // const [sectionsData, setSectionsData] = useState({} as SectionsData);
  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
    console.log(tutorial);
  }, [params.tutorialid]);

  // TODO: get title of first question + append to titles[]
  useEffect(() => {
    if (tutorial !== null && tutorial.order.length > 0) {
      const first = tutorial.order[0];

      const fetchContent = async () => {
        try {
          const content = await fetchQuestionContent(params.tutorialid, first);
          console.log("Fetched question content:", content);
          // Handle the fetched content as needed (e.g., set to state)
        } catch (error) {
          console.error("Error:", error);
        }
      };

      fetchContent();
    }
  }, [tutorial]);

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
          headerText={`${classroom?.course_code}: ${classroom?.name} - ${tutorial?.title} `}
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: "3em",
          padding: "3em 1.5em",
        }}
      >
        <Sidebar>progressively add questions here</Sidebar>
        <ContentBox
          tutorialId={params.tutorialid}
          selected={selected}
          role="student"
          titles={titles}
          // setSectionTitle={setSectionTitle}
          // sectionsData={sectionsData}
          // setSectionsData={setSectionsData}
        >
          put content here
        </ContentBox>
      </Box>
    </Box>
  );
}
