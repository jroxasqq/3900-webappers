"use client";

import { useEffect, useState } from "react";
import { Box, Button, MenuItem, Typography, useMediaQuery } from "@mui/material";
import { useRouter } from "next/navigation";

import Navbar from "@/src/components/navbar/Navbar";
import Sidebar from "@/src/components/tutorialpage/Sidebar";
import ReviewContentBox from "@/src/components/tutorialpage/contentbox/ReviewContentBox";

import {
  fetchClassroom,
  fetchRawContent,
  fetchTutorial,
  fetchTutorialStudentResponses,
} from "@/src/helpers/apiHelpers";
import { Classroom, StudentResponseSummary, Tutorial, TutorialContent } from "@/types";

const StudentTutorialReviewPage = ({
  params,
}: {
  params: { classroomid: string; tutorialid: string };
}) => {
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [order, setOrder] = useState<TutorialContent[]>([]);
  const [allContent, setAllContent] = useState<TutorialContent[]>([]);
  const [responses, setResponses] = useState<StudentResponseSummary[]>([]);
  const [selected, setSelected] = useState<TutorialContent | null>(null);

  const router = useRouter();
  const isNonMobile = useMediaQuery("(min-width:800px)");

  // Fetch tutorial
  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
  }, [params.tutorialid]);

  // Fetch classrom.
  useEffect(() => {
    fetchClassroom(params.classroomid, setClassroom);
  }, [params.classroomid]);

  // Fetch progress for sidebar
  useEffect(() => {
    const fetchOrderedContent = async () => {
      try {
        fetchRawContent(params.tutorialid, setAllContent);
        const fetchedResponses: StudentResponseSummary[] = await fetchTutorialStudentResponses(
          params.tutorialid
        );
        setResponses(fetchedResponses);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrderedContent();
  }, [tutorial]);

  useEffect(() => {
    // Filter out content from the order if no response exists for it.
    if (responses && allContent) {
      const responseContentTitles = new Set(responses.map((r) => r.title));
      setOrder(
        allContent.filter(
          (content) => content.type === "content" || responseContentTitles.has(content.title)
        )
      );
    }
  }, [allContent, responses]);

  const getResponse = () => {
    if (selected) {
      if (selected.type === "content") return "";
      return responses.filter((r) => r.content_id === selected._id)[0].response;
    }
    return "";
  };

  const handleExit = () => router.push(`/student/classroom/${params.classroomid}/`);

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
          <Sidebar>
            {order.map((question, index) => (
              <MenuItem key={index} onClick={() => setSelected(order[index])}>
                {question.title}
              </MenuItem>
            ))}
          </Sidebar>
          <Button
            sx={{
              backgroundColor: "#8d5dd7",
              mt: "16px",
              width: "100%",
            }}
            variant="contained"
            onClick={handleExit}
          >
            <Typography>Exit</Typography>
          </Button>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <ReviewContentBox selected={selected} response={getResponse()} />
        </Box>
      </Box>
    </Box>
  );
};

export default StudentTutorialReviewPage;
