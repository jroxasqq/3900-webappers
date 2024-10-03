import React, { useState } from 'react'
import { Menu, MenuItem } from '@mui/material'
import { ClassroomSummary } from '@/types';
import ClassroomEditModal from './ClassroomEditModal';
import ClassroomDeleteModal from './ClassroomDeleteModal';
import ClassroomArchiveModal from './ClassroomArchiveModal';

// A menu component for classrooms
const ClassroomCardMenu : React.FC<{
    classroom: ClassroomSummary,
    menu: null | HTMLElement,
    open: boolean,
    closeMenu: () => void,
}> = ({ classroom, menu, open, closeMenu }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const leaveClassroom = () => {
    //TODO: make api call to leave classroom
    // update classrooms state
    // display error when trying to leave if only educator in classroom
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
        <MenuItem onClick={() => setEditOpen(true)}>Edit</MenuItem>
          <ClassroomEditModal classroom={classroom} open={editOpen} closeModal={() => setEditOpen(false)} />
        <MenuItem onClick={() => setArchiveOpen(true)}>Archive</MenuItem>
          <ClassroomArchiveModal classroom={classroom} open={archiveOpen} closeModal={() => setArchiveOpen(false)} />
        <MenuItem onClick={() => setDeleteOpen(true)}>Delete</MenuItem>
          <ClassroomDeleteModal classroom={classroom} open={deleteOpen} closeModal={() => setDeleteOpen(false)} />
        <MenuItem onClick={leaveClassroom}>Leave</MenuItem>
      </Menu>
  )
}

export default ClassroomCardMenu