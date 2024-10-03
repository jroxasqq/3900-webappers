import React, { useState } from 'react'
import { Menu, MenuItem } from '@mui/material'
import { ClassroomSummary } from '@/types';
import ClassroomEditModal from './ClassroomEditModal';
import ClassroomDeleteModal from './ClassroomDeleteModal';
import ClassroomArchiveModal from './ClassroomArchiveModal';

// A component that displays information for a classroom
const ClassroomCardMenu : React.FC<{
    classroom: ClassroomSummary,
    menu: null | HTMLElement,
    open: boolean,
    closeMenu: () => void,
}> = ({ classroom, menu, open, closeMenu }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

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
      </Menu>
  )
}

export default ClassroomCardMenu