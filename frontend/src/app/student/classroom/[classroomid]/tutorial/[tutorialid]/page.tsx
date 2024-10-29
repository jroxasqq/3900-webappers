"use client";

import Navbar from "@/src/components/navbar/Navbar";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import { MenuItem } from "@mui/material";
import {
  fetchClassroom,
  fetchQuestionContent,
  fetchTutorial,
} from "@/src/fetchHelpers";
import { Classroom, Order, Tutorial, TutorialContent } from "@/types";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import StudentContentBox from "@/src/components/tutorialpage/contentbox/StudentContentBox";
import { NextSectionButton } from "@/src/components/tutorialpage/contentbox/NextSectionButton";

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

  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
    // console.log('this is the tutorial: ')
    // console.log(tutorial);
  }, [params.tutorialid]);

  // Initialise section order
  useEffect(() => {
    const initializeOrderWithFirstQuestion = async () => {
      try {
        if (tutorial?.order && tutorial.order.length > 0) {
          const firstQuestionId = tutorial.order[0];

          const content = await fetchQuestionContent(
            params.tutorialid,
            firstQuestionId
          );
          setOrder([content]);
        }
      } catch (error) {
        console.error("Error initializing order with first question:", error);
      }
    };

    initializeOrderWithFirstQuestion();
  }, [tutorial, params.tutorialid]);

  const fetchAndAppendNextSection = async (nextContentId: Order) => {
    try {
      const nextContent = await fetchQuestionContent(
        params.tutorialid,
        nextContentId
      );
      setOrder((prevOrder) => [...prevOrder, nextContent]);
    } catch (error) {
      console.error("Error fetching next section content:", error);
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
          openPlusModal={() => {}}
          headerText={`${classroom?.course_code}: ${classroom?.name} - ${tutorial?.title} `}
          hasPlus={false}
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
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <StudentContentBox 
            currSection={order[order.length - 1]} 
            tutorialId={params.tutorialid}
            contentId={order[order.length - 1]?._id || ""}
            onNextSection={fetchAndAppendNextSection}
          />
          <NextSectionButton
            tutorialId={params.tutorialid}
            contentId={order[order.length - 1]?._id || ""}
            responseData={{}}
            onNextSection={fetchAndAppendNextSection}
          />
        </Box>
      </Box>
    </Box>
  );
}
