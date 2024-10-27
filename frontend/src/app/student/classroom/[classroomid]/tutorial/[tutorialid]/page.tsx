"use client";

import Navbar from "@/src/components/navbar/Navbar";
import { fetchTutorial } from "@/src/fetchHelpers";
import { Tutorial } from "@/types";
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

  useEffect(() => {
    fetchTutorial(params.tutorialid, setTutorial);
    console.log(tutorial);
  }, [params.tutorialid]);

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
          // headerText={`${classroom.course_code} ${classroom.name} ${classroom.term}`}
        />
      </Box>
    </Box>
  );
}
