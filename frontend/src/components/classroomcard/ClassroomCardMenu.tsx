import React, { useEffect, useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import { ClassroomSummary } from "@/types";
import ClassroomEditModal from "./ClassroomEditModal";
import ClassroomDeleteModal from "./ClassroomDeleteModal";
import ClassroomArchiveModal from "./ClassroomArchiveModal";
import config from "@/src/config.json";
import axios from "axios";
import { useAppContext } from "@/src/context";

// A menu component for classrooms
const ClassroomCardMenu: React.FC<{
  classroom: ClassroomSummary;
  menu: null | HTMLElement;
  open: boolean;
  closeMenu: () => void;
}> = ({ classroom, menu, open, closeMenu }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [role, setRole] = useState("");
  const { classrooms, setClassrooms } = useAppContext();

  const leaveClassroom = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      await axios.delete(
        `${config.BASE_URL}/api/classrooms/remove_users/${classroom.classroom_id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { user_ids: [userId] },
        }
      );

      // Update classroom context.
      setClassrooms(
        classrooms.filter(
          (x: ClassroomSummary) => x.classroom_id !== classroom.classroom_id
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRole(res.data.role);
      } catch (error) {
        console.log(error);
      }
    };
    fetchRole();
  }, []);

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
        <>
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
        </>
      )}
      <MenuItem onClick={leaveClassroom}>Leave</MenuItem>
    </Menu>
  );
};

export default ClassroomCardMenu;
