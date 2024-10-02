import React, { useState } from 'react'
import { Box, Card, CardActionArea, CardContent, CardHeader, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'

import { Classroom } from '@/types'

// A component that displays information for a classroom
const ClassroomCardMenu : React.FC<{
    menu: null | HTMLElement,
    open: boolean,
    closeMenu: () => void,
}> = ({ menu, open, closeMenu }) => {

  return (
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        anchorEl={menu}
        open={open}
        onClose={closeMenu}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <MenuItem onClick={closeMenu}>Edit</MenuItem>
        <MenuItem onClick={closeMenu}>Archive</MenuItem>
        <MenuItem onClick={closeMenu}>Delete</MenuItem>
      </Menu>
  )
}

export default ClassroomCardMenu