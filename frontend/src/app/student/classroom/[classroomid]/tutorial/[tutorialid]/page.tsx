"use client";

import Navbar from "@/src/components/navbar/Navbar";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import { Button, MenuItem, Typography, useMediaQuery } from "@mui/material";
import {
  fetchClassroom,
  fetchQuestionContent,
  fetchTutorial,
  fetchTutorialProgress,
  fetchTutorialStudentResponses,
  saveProgress,
} from "@/src/helpers/apiHelpers";
import { useRouter } from "next/navigation";
import {
  Classroom,
  ID,
  Order,
  ResponseSummary,
  StudentResponseSummary,
  Tutorial,
  TutorialContent,
} from "@/types";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import StudentContentBox from "@/src/components/tutorialpage/contentbox/StudentContentBox";
import dayjs, { Dayjs } from "dayjs";
import CompletionModal from "@/src/components/tutorialpage/CompletionModal";

/**
 * Student Tutorial Completion Page
 */
const StudentTutorialPage = ({
  params,
}: {
  params: { classroomid: ID; tutorialid: ID };
}) => {
  const router = useRouter();
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [order, setOrder] = useState<TutorialContent[]>([]);
  const [nextContentId, setNextContentId] = useState<ID>("");
  const [startTime, setStartTime] = useState<Dayjs | null>(null);
  const [hasNoAttempts, setHasNoAttempts] = useState(false);
  const [response, setResponse] = useState<ResponseSummary>();
  const isNonMobile = useMediaQuery("(min-width:800px)");

  // Completion Modal States
  const [open, setOpen] = useState<boolean>(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Fetch classroom
  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  // Fetch tutorial
  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
  }, [params.tutorialid]);

  // useEffect(() => {
  //   console.log(tutorial);
  // }, [tutorial]);
  // useEffect(() => {
  //   console.log(classroom);
  // }, [classroom]);

  // Fetch progress for sidebar
  useEffect(() => {
    const fetchOrderedContent = async () => {
      try {
        const prevResponses: ID[] = await fetchTutorialProgress(
          params.tutorialid
        );

        const initialOrder: TutorialContent[] = await Promise.all(
          prevResponses.map(async (e) => {
            const content = await fetchQuestionContent(params.tutorialid, e);
            return content;
          })
        );

        setOrder(initialOrder);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrderedContent();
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
        const res: StudentResponseSummary[] =
          await fetchTutorialStudentResponses(params.tutorialid);

        const questionAmount: number = res.length;
        let correct: number = 0;
        let totalTime: number = 0;

        res.forEach((q) => {
          if (q.is_correct) {
            correct += 1;
          }
          totalTime += q.time_taken;
        });
        if (tutorial !== null) {
          const resSummary: ResponseSummary = {
            questionAmount: questionAmount,
            correct: correct,
            timeTaken: totalTime,
            title: tutorial.title,
          };
          console.log(resSummary);
          setResponse(resSummary);
        }
        handleOpen();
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

  // Initialise start time when there is a new question.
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
      {response !== undefined && open && (
        <CompletionModal
          open={open}
          onClose={handleClose}
          response={response}
          classroomid={params.classroomid}
        />
      )}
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
