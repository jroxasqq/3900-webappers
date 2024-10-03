import React from 'react'
import { Menu, MenuItem } from '@mui/material'
import { ClassroomSummary } from '@/types'

// A component that displays information for a classroom
const ClassroomArchivedCardMenu : React.FC<{
    classroom: ClassroomSummary,
    menu: null | HTMLElement,
    open: boolean,
    closeMenu: () => void,
}> = ({ classroom, menu, open, closeMenu }) => {
  const unarchiveClassroom = () => {
    // replace with api call or setState
    classroom.archived = false;
    console.log("hello");
  }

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
        <MenuItem onClick={unarchiveClassroom}>Unarchive</MenuItem>
      </Menu>
  )
}

export default ClassroomArchivedCardMenu