'use client';
import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import NavbarLogo from './NavbarLogo';
import { AccountCircle } from '@mui/icons-material';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import { deepPurple } from '@mui/material/colors';

const Navbar: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleModal = () => {
    console.log('Insert add logic');
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position='static'
        sx={{ px: '30px', bgcolor: '#ffffff', pt: 1, pb: 1 }}
        elevation={0}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }} disableGutters>
          <NavbarLogo />
          <Box sx={{ display: 'flex' }}>
            <IconButton
              aria-label='account of current user'
              onClick={handleModal}
              sx={{ color: 'light-grey' }}
            >
              <AddIcon fontSize='large'/>
            </IconButton>
            <div>
              <IconButton
                size='small'
                aria-label='account of current user'
                aria-controls='menu-appbar'
                aria-haspopup='true'
                onClick={handleMenu}
                sx={{ color: '#000000' }}
              >
                <Avatar sx={{ bgcolor: deepPurple[500] }}>U</Avatar>
              </IconButton>
              <Menu
                id='menu-appbar'
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose}>
                  <Box sx={{ display: 'flex' }}>
                    <Avatar sx={{ bgcolor: deepPurple[500] }}>U</Avatar>
                    <Box sx={{ ml: '10px' }}>
                      {/* TODO Username & S/E variable */}
                      <Typography fontWeight='semi-bold'>Username</Typography>
                      <Typography>Student/Educator</Typography>
                    </Box>
                  </Box>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Box sx={{ display: 'flex' }}>
                    <LogoutIcon sx={{ mr: '10px' }} />
                    <Typography>Sign out</Typography>
                  </Box>
                </MenuItem>
              </Menu>
            </div>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
