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

import React, { useState } from "react";
import ClassroomAddModal from "@/src/components/classroompage/ClassroomAddModal";

export default function StudentDashboard() {
  const classrooms = [
    {
      classroom_id: "1",
      code: "CHEM1001",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: false,
    },
    {
      classroom_id: "2",
      code: "CHEM1002",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: false,
    },
    {
      classroom_id: "3",
      code: "CHEM1003",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: true,
    },
    {
      classroom_id: "4",
      code: "CHEM1004",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: true,
    },
    {
      classroom_id: "5",
      code: "CHEM1005",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: true,
    },
    {
      classroom_id: "6",
      code: "CHEM1006",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: false,
    },
    {
      classroom_id: "7",
      code: "CHEM1007",
      name: "Introductory Chemistry",
      term: "24T3",
      colour: "#5E87D8",
      archived: true,
    },
  ];

  const [addOpen, setAddOpen] = useState(false);

  return (
    <Box sx={{ backgroundColor: "#F3F5FA", minHeight: "100vh" }}>
      <Navbar openPlusModal={() => setAddOpen(true)} />
      <ClassroomAddModal open={addOpen} closeModal={() => setAddOpen(false)} />
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, pt: 2 }}>
        {classrooms
          .filter((x) => !x.archived)
          .map((x) => (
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
              .filter((x) => x.archived)
              .map((x) => (
                <ClassroomCard key={x.classroom_id} classroom={x} />
              ))}
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
