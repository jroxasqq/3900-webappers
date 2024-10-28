"use client";

import Navbar from "@/src/components/navbar/Navbar";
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
import StudentContentBox from "@/src/components/tutorialpage/contentbox/studentContentBox";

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
  const [currSection, setCurrSection] = useState<TutorialContent | null>(null);

  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
    console.log(tutorial);
  }, [params.tutorialid]);

  // Initialise section order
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

  // Update currentSection whenever order state changes
  useEffect(() => {
    if (order.length > 0) {
      setCurrSection(order[order.length - 1]);
    }
  }, [order]);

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
        <StudentContentBox currSection={currSection} />
      </Box>
    </Box>
  );
}
