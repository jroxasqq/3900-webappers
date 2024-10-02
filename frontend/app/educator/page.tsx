"use client";

import React, { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import ClassroomCard from "@/components/classroom/ClassroomCard"

export default function EducatorDashboard() {
  const [classrooms, setClassrooms] = useState([
    {
      "classroom_id": "1",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
    {
      "classroom_id": "2",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
    {
      "classroom_id": "3",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
    {
      "classroom_id": "1",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
    {
      "classroom_id": "2",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
    {
      "classroom_id": "3",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },    {
      "classroom_id": "1",
      "code": "CHEM1001",
      "name": "Introductory Chemistry",
      "term": "24T3",
      "colour": "5E87D8",
      "created_at": "<timestamp>"
    },
  ])

  return (
    <Box sx={{ backgroundColor: '#F3F5FA', minHeight: '100vh'}}>
      <Typography>
        Educator Dashboard
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {classrooms.map(x => (
          <ClassroomCard key={x.classroom_id} classroom={x} />
        ))}
      </Box>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
          sx={{ backgroundColor: '#F3F5FA' }}
        >
          <Typography variant='h6'>
            Archived Classrooms
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {classrooms.map(x => (
              <ClassroomCard key={x.classroom_id} classroom={x} />
            ))}
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}