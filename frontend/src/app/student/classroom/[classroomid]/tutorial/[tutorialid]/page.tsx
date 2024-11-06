"use client";

import Navbar from "@/src/components/navbar/Navbar";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import { Button, MenuItem, Typography, useMediaQuery } from "@mui/material";
import {
  fetchClassroom,
  fetchQuestionContent,
  fetchTutorial,
  fetchTutorialContentResponsesForStudent,
  saveProgress,
} from "@/src/fetchHelpers";
import { useRouter } from "next/navigation";
import {
  Classroom,
  Order,
  StudentResponse,
  Tutorial,
  TutorialContent,
} from "@/types";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import StudentContentBox from "@/src/components/tutorialpage/contentbox/StudentContentBox";
import dayjs, { Dayjs } from "dayjs";

/**
 * Student Tutorial Completion Page
 */
const StudentTutorialPage = ({
  params,
}: {
  params: { classroomid: string; tutorialid: string };
}) => {
  const router = useRouter();
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [order, setOrder] = useState<TutorialContent[]>([]);
  const [nextContentId, setNextContentId] = useState<string>("");
  const [startTime, setStartTime] = useState<Dayjs | null>(null);
  const [hasNoAttempts, setHasNoAttempts] = useState(false);
  const isNonMobile = useMediaQuery("(min-width:800px)");

  // Fetch classroom
  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  // Fetch tutorial
  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
  }, [params.tutorialid]);

  // useEffect(() => {
  //   console.log("ORDER");
  //   console.log(order);
  // }, [order]);

  // useEffect(() => {
  //   if (tutorial !== null) {
  //     console.log(tutorial);
  //     console.log(tutorial.current_content);
  //   }
  // }, [tutorial]);

  useEffect(() => {
    const initialiseAndFetchContent = async () => {
      try {
        const progressIds: string[] = [];

        // Initialize progress IDs
        const previousResponses = await fetchTutorialContentResponsesForStudent(
          params.tutorialid
        );

        if (previousResponses.length === 0 && tutorial !== null) {
          const content = await fetchQuestionContent(
            params.tutorialid,
            tutorial.current_content
          );
          setOrder([content]);
        } else {
          previousResponses.forEach((res: StudentResponse) => {
            progressIds.push(res.content_id);
          });
          console.log("Progress IDs:", progressIds);

          // Fetch question content based on progress IDs
          const initialOrder: TutorialContent[] = await Promise.all(
            progressIds.map(async (id) => {
              const content = await fetchQuestionContent(params.tutorialid, id);
              return content;
            })
          );

          console.log("Fetched contents:", initialOrder);

          setOrder(initialOrder);
        }
      } catch (error) {
        console.log(error);
      }
    };

    initialiseAndFetchContent();
  }, [tutorial]);

  /**
   * Fetch content id of next section and update order state
   * @param nextContentId
   * @condition if nextContentId is "End" -> set as complete and navigate
   */
  const fetchAndAppendNextSection = async (nextContentId: Order) => {
    try {
      if (!nextContentId || nextContentId === "End") {
        saveProgress(
          params.tutorialid,
          order[order.length - 1]._id,
          "complete"
        );
        router.push(`/student/classroom/${params.classroomid}/`);
        return;
      }
      const nextContent = await fetchQuestionContent(
        params.tutorialid,
        nextContentId
      );

      // If this section is NOT a re-attempt.
      if (order.length >= 1 && order[order.length - 1]._id !== nextContentId) {
        // Show user's answer and the correct answer for 3 seconds.
        setHasNoAttempts(true);
        await new Promise((resolve) => setTimeout(resolve, 3000));
        setHasNoAttempts(false);

        setOrder((prevOrder) => [...prevOrder, nextContent]);
      }

      setNextContentId(nextContent.nextContentId);
    } catch (error) {
      console.error("Error fetching next section content:", error);
    }
  };

  // Iniitalise start time when there is a new question.
  useEffect(() => {
    setStartTime(dayjs());
  }, [order]);

  // Save student progress when entering new section
  useEffect(() => {
    if (order.length !== 0) {
      if (nextContentId !== "End") {
        saveProgress(
          params.tutorialid,
          order[order.length - 1]._id,
          "in_progress"
        );
      } else if (nextContentId === "End") {
        saveProgress(
          params.tutorialid,
          order[order.length - 1]._id,
          "complete"
        );
      }
    }
  }, [nextContentId, order, params.tutorialid]);

  const handleExitBtn = () => {
    router.push(`/student/classroom/${params.classroomid}/`);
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
          flexDirection: isNonMobile ? "row" : "column",
          gap: "3em",
          padding: "3em 1.5em",
        }}
      >
        <Box>
          {isNonMobile && (
            <Sidebar>
              {order.map((question, index) => (
                <MenuItem key={index}>{question.title}</MenuItem>
              ))}
            </Sidebar>
          )}
          <Button
            variant="contained"
            sx={{ backgroundColor: "#8d5dd7", mt: "16px", width: "100%" }}
            onClick={handleExitBtn}
          >
            <Typography>Exit</Typography>
          </Button>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <StudentContentBox
            currSection={order[order.length - 1]}
            tutorialId={params.tutorialid}
            onNextSection={fetchAndAppendNextSection}
            startTime={startTime}
            hasNoAttempts={hasNoAttempts}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default StudentTutorialPage;
