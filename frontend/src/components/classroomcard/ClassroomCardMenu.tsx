import React, { useEffect, useState } from "react";
import { Box, Menu, MenuItem } from "@mui/material";
import { ClassroomSummary } from "@/types";
import ClassroomEditModal from "./ClassroomEditModal";
import ClassroomDeleteModal from "./ClassroomDeleteModal";
import ClassroomArchiveModal from "./ClassroomArchiveModal";
import { fetchRole, leaveClassroom } from "@/src/fetchHelpers";
import { useAppContext } from "@/src/context";

// A menu component for classrooms
const ClassroomCardMenu: React.FC<{
  classroom: ClassroomSummary;
  menu: null | HTMLElement;
  open: boolean;
  closeMenu: () => void;
}> = ({ classroom, menu, open, closeMenu }) => {
  const { classrooms, setClassrooms } = useAppContext();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const { role, setRole } = useAppContext();

  useEffect(() => {
    if (!role) fetchRole(setRole);
  }, []);

  const handleLeave = () => {
    const userId = localStorage.getItem("userId") || "";
    leaveClassroom(classroom.classroom_id, userId, classrooms, setClassrooms);
  }

  return (
    <Menu
      id="demo-positioned-menu"
      aria-labelledby="demo-positioned-button"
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
      {role === "educator" && (
        <Box>
          <MenuItem onClick={() => setEditOpen(true)}>Edit</MenuItem>
          <ClassroomEditModal
            classroom={classroom}
            open={editOpen}
            closeModal={() => setEditOpen(false)}
          />
          <MenuItem onClick={() => setArchiveOpen(true)}>Archive</MenuItem>
          <ClassroomArchiveModal
            classroom={classroom}
            open={archiveOpen}
            closeModal={() => setArchiveOpen(false)}
          />
          <MenuItem onClick={() => setDeleteOpen(true)}>Delete</MenuItem>
          <ClassroomDeleteModal
            classroom={classroom}
            open={deleteOpen}
            closeModal={() => setDeleteOpen(false)}
          />
        </Box>
      )}
      <MenuItem onClick={handleLeave}>Leave</MenuItem>
    </Menu>
  );
};

export default ClassroomCardMenu;
