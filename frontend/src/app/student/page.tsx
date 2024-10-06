import Navbar from '@/src/components/navbar/Navbar';
import { Box } from '@mui/material';
import React from 'react';

export default function StudentDashboard() {

  return (
    <Box sx={{ backgroundColor: '#F3F5FA', minHeight: '100vh' }}>
      <Navbar openPlusModal={() => {}} />
      <h3>Student Dashboard</h3>
    </Box>
  );
}
