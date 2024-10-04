import Navbar from '@/components/navbar/Navbar';
import { Box } from '@mui/material';

export default function StudentDashboard() {
  return (
    <Box sx={{ backgroundColor: '#F3F5FA', minHeight: '100vh', px: '30px' }}>
      <Navbar />
      <h3>Student Dashboard</h3>
    </Box>
  );
}
