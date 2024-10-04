// import { AppBar, Box } from '@mui/material';
import { AppBar } from '@mui/material';
import React from 'react';
// import NavbarLogo from './NavbarLogo';

const Navbar: React.FC = () => {
  return (
    // <Box
    //   sx={{
    //     bgcolor: '#ffffff',
    //     display: 'flex',
    //     justifyContent: 'space-between',
    //     mx: '0',
    //     width: '100vw-60px',
    //   }}
    // >
    //   {/* Left Div */}
    //   <Box
    //     sx={{
    //       bgcolor: '#000000',
    //       height: '80px',
    //       width: '100px',
    //       display: 'flex',
    //       alignItems: 'center',
    //       justifyContent: 'center',
    //     }}
    //   >
    //     <NavbarLogo />
    //   </Box>
    //   {/* Logo + Name */}
    //   {/* Right Div */}
    //   <Box sx={{ bgcolor: '#000000', height: '80px', width: '100px' }}></Box>
    //   {/* Add Classroom Button */}
    //   {/* User Profile */}
    // </Box>
    <AppBar />
  );
};

export default Navbar;
