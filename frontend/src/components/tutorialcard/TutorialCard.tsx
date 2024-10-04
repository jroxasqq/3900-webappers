import React, { useState } from 'react'
import { Box, Card, CardActionArea, CardContent, CardHeader, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'

import { TutorialSummary } from '@/types'

// A component that displays information for a tutorial
const TutorialCard : React.FC<{
    tutorial: TutorialSummary;
    totalStudents: number,
}> = ({ tutorial, totalStudents }) => {
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const open = Boolean(menu);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setMenu(null);
  };

  const deleteTutorial = () => {
    // TODO: make api call
  }

  // TODO: get user from local storage to see if they are a student, if they are, change menu accordingly

  return (
    <Box>
      <Card
        sx={{ marginLeft: 1, marginBottom: 1, width: '23vw' }}
      >
        <CardHeader
          action={
          <IconButton aria-label="settings" onClick={openMenu}>
              <MoreVertIcon style={{ color: 'white' }}/>
          </IconButton>
          }
          sx={{
              backgroundColor: `${tutorial.colour}`,
              height: 120
          }}
        />
        <CardActionArea>
          <Box sx={{ width: '40vw', height: '130'}}>
          </Box>
          <CardContent>
            <Typography variant='subtitle1' component='div'>
              {tutorial.name}
            </Typography>
            <Typography variant='subtitle2' component='div'>
              {tutorial.status}
            </Typography>
            <Typography variant='subtitle2' component='div'>
              {tutorial.submissions.length}/{totalStudents} submitted
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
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
        <MenuItem onClick={deleteTutorial}>Delete</MenuItem>
      </Menu>
    </Box>
  )
}

export default TutorialCard