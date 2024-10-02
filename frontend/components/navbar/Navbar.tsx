import { Box, Container } from '@mui/material';
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <Container
      disableGutters
      sx={{
        bgcolor: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      {/* Left Div */}
      {/* Logo + Name */}
      <Box sx={{ bgcolor: '#000000', height: '80px', width: '100px' }} />
      {/* Right Div */}
      {/* Add Classroom Button */}
      {/* User Profile */}
    </Container>
  );
};

export default Navbar;
