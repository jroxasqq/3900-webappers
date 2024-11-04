import React, { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import { TutorialSummary } from "@/types";
import TutorialDeleteModal from "./TutorialDeleteModal";
import TutorialDuplicateModal from "./TutorialDuplicateModal";

// A menu component for tutorial cards
const TutorialCardMenu: React.FC<{
  tutorial: TutorialSummary;
  menu: null | HTMLElement;
  open: boolean;
  closeMenu: () => void;
}> = ({ tutorial, menu, open, closeMenu }) => {
  const [duplicateOpen, setDuplicateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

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
      <MenuItem onClick={() => setDuplicateOpen(true)}>Duplicate</MenuItem>
      <TutorialDuplicateModal
        tutorial={tutorial}
        open={duplicateOpen}
        closeModal={() => setDuplicateOpen(false)}
      />
      <MenuItem onClick={() => setDeleteOpen(true)}>Delete</MenuItem>
      <TutorialDeleteModal
        tutorial={tutorial}
        open={deleteOpen}
        closeModal={() => setDeleteOpen(false)}
        />
    </Menu>
  );
};

export default TutorialCardMenu;