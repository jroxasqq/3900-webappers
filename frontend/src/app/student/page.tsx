"use client";

import ClassroomCard from "@/src/components/classroomcard/ClassroomCard";
import Navbar from "@/src/components/navbar/Navbar";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import React, { useEffect, useState } from "react";
import ClassroomAddModal from "@/src/components/classroompage/ClassroomAddModal";
import { useAppContext } from "@/src/context";

import { ClassroomSummary } from "@/types";
import { fetchClassrooms } from "@/src/fetchHelpers";

/**
 * Student Dashboard
 * - displays the different classes a student is enrolled in.
 * @returns
 */
export default function StudentDashboard() {
  const { classrooms, setClassrooms } = useAppContext();

  // Fetch accessible classrooms for display
  useEffect(() => {
    fetchClassrooms(setClassrooms);
  }, [setClassrooms]);

  useEffect(() => {
    console.log("Updated classrooms:", classrooms);
  }, [classrooms]);

  const [addOpen, setAddOpen] = useState(false);

  return (
    <Box sx={{ backgroundColor: "#F3F5FA", minHeight: "100vh" }}>
      <Navbar openPlusModal={() => setAddOpen(true)} />
      <ClassroomAddModal open={addOpen} closeModal={() => setAddOpen(false)} />
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, pt: 2 }}>
        {classrooms
          .filter((x: ClassroomSummary) => !x.archived)
          .map((x: ClassroomSummary) => (
            <ClassroomCard key={x.classroom_id} classroom={x} />
          ))}
      </Box>
      <Accordion sx={{ marginTop: 5 }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
          sx={{ backgroundColor: "#F3F5FA" }}
        >
          <Typography variant="h6">Archived Classrooms</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ backgroundColor: "#F3F5FA", padding: 0 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {classrooms
              .filter((x: ClassroomSummary) => x.archived)
              .map((x: ClassroomSummary) => (
                <ClassroomCard key={x.classroom_id} classroom={x} />
              ))}
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
