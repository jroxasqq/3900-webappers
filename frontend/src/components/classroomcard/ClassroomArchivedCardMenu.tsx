import React from "react";
import { Menu, MenuItem } from "@mui/material";
import { ClassroomSummary } from "@/types";
import { editClassroom } from "@/src/helpers/apiHelpers";
import { useAppContext } from "@/src/context";

/**
 * A menu component for archived classrooms
 */
const ClassroomArchivedCardMenu: React.FC<{
  classroom: ClassroomSummary;
  menu: null | HTMLElement;
  open: boolean;
  closeMenu: () => void;
}> = ({ classroom, menu, open, closeMenu }) => {
  const { classrooms, setClassrooms } = useAppContext();
  const unarchiveClassroom = async () => {
    editClassroom(
      classroom.classroom_id,
      { archived: false },
      classroom,
      classrooms,
      setClassrooms
    );
  };

  return (
    <Menu
      anchorEl={menu}
      open={open}
      onClose={closeMenu}
      anchorOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
    >
      <MenuItem onClick={unarchiveClassroom}>Unarchive</MenuItem>
    </Menu>
  );
};

export default ClassroomArchivedCardMenu;
