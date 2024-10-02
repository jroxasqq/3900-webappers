import React, { useState } from 'react'
import { Box, Card, CardActionArea, CardContent, CardHeader, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'

import { Classroom } from '@/types'

import ClassroomCardMenu from './ClassroomCardMenu'

// A component that displays information for a classroom
const ClassroomCard : React.FC<{
    classroom: Classroom;
}> = ({ classroom }) => {
  const [menu, setMenu] = React.useState<null | HTMLElement>(null);
  const open = Boolean(menu);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setMenu(null);
  };

  return (
    <Box>
      <Card sx={{ marginLeft: 1, marginBottom: 1, width: '23vw' }}>
        <CardHeader
          action={
          <IconButton aria-label="settings" onClick={openMenu}>
              <MoreVertIcon style={{ color: 'white' }}/>
          </IconButton>
          }
          sx={{
              backgroundColor: `#${classroom.colour}`,
              height: 150
          }}
        />
        <CardActionArea>
          <Box sx={{ width: '40vw', height: '130'}}>
          </Box>
          <CardContent>
            <Typography variant='h6' component='div'>
              {classroom.code}
            </Typography>
            <Typography variant='subtitle1' component='div'>
              {classroom.name}
            </Typography>
            <Typography variant='subtitle1' component='div'>
              {classroom.term}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      <ClassroomCardMenu menu={menu} open={open} closeMenu={closeMenu} />
    </Box>
  )
}

export default ClassroomCard
