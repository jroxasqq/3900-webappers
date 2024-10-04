'use client';
import {
  AppBar,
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
        sx={{ px: '30px', bgcolor: '#ffffff', pt: '30px', pb: '10px' }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <NavbarLogo />

          <Box sx={{ display: 'flex' }}>
            <IconButton
              size='large'
              aria-label='account of current user'
              onClick={handleModal}
              sx={{ color: '#000000' }}
            >
              <AddIcon sx={{ width: '48px', height: '48px' }} />
            </IconButton>
            <div>
              <IconButton
                size='large'
                aria-label='account of current user'
                aria-controls='menu-appbar'
                aria-haspopup='true'
                onClick={handleMenu}
                sx={{ color: '#000000' }}
              >
                <AccountCircle sx={{ width: '48px', height: '48px' }} />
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
                    <AccountCircle sx={{ width: '48px', height: '48px' }} />
                    <Box sx={{ ml: '10px' }}>
                      {/* TODO Username & S/E variable */}
                      <Typography>Username</Typography>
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
