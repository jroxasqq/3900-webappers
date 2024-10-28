"use client";

import Navbar from "@/src/components/navbar/Navbar";
import ContentBox from "@/src/components/tutorialpage/ContentBox";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import { MenuItem } from "@mui/material";
import {
  fetchClassroom,
  fetchQuestionContent,
  fetchTutorial,
} from "@/src/fetchHelpers";
import { Classroom, Tutorial, TutorialContent } from "@/types";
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
  const [order, setOrder] = useState<TutorialContent[]>([]);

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
    const initializeOrderWithFirstQuestion = async () => {
      try {
        if (tutorial?.order && tutorial.order.length > 0) {
          const firstQuestionId = tutorial.order[0];

          // Fetch content for only the first question and initialize the order state
          const content = await fetchQuestionContent(
            params.tutorialid,
            firstQuestionId
          );
          setOrder([content]); // Set the order with only the first question content
        }
      } catch (error) {
        console.error("Error initializing order with first question:", error);
      }
    };

    initializeOrderWithFirstQuestion();
  }, [tutorial, params.tutorialid]);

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
        <Sidebar>
          {order.map((question, index) => (
            <MenuItem key={index}>{question.title}</MenuItem>
          ))}
        </Sidebar>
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
