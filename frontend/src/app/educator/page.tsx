"use client";

import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import ClassroomCard from "@/src/components/classroomcard/ClassroomCard";
import Navbar from "@/src/components/navbar/Navbar";
import ClassroomAddModal from "@/src/components/classroompage/ClassroomAddModal";
import { useAppContext } from "@/src/context";

import { ClassroomSummary } from "@/types";
import { fetchClassrooms } from "@/src/helpers/apiHelpers";

/**
 * An educator dashboard that displays a educator's classes.
 */
const EducatorDashboard = () => {
  const { classrooms, setClassrooms } = useAppContext();

  useEffect(() => {
    fetchClassrooms(setClassrooms);
  }, [setClassrooms]);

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
};

export default EducatorDashboard;
