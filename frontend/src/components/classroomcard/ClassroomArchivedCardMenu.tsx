import React from 'react'
import { Menu, MenuItem } from '@mui/material'
import { ClassroomSummary } from '@/types'
import { useAppContext } from '@/src/context'
import axios from 'axios'
import config from '@/src/config.json';

// A menu component for archived classrooms
const ClassroomArchivedCardMenu : React.FC<{
    classroom: ClassroomSummary,
    menu: null | HTMLElement,
    open: boolean,
    closeMenu: () => void,
}> = ({ classroom, menu, open, closeMenu }) => {
  const { classrooms, setClassrooms } = useAppContext();

  const unarchiveClassroom = async () => {
    try {
      const token = localStorage.getItem('token');

      await axios.put(`${config.BASE_URL}/api/classroom/${classroom.classroom_id}`, {
        archived: false,
      }, {
        headers: { Authorization: `Bearer ${token}`}
      });

      // Update classroom context.
      classroom.archived = false;
      setClassrooms([...classrooms]);

    } catch (error) {
      console.log(error);
    }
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