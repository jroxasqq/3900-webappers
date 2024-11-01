import React, { useEffect, useState } from "react";
import { Box, Menu, MenuItem } from "@mui/material";
import { TutorialSummary } from "@/types";
import { fetchRole, leaveClassroom } from "@/src/fetchHelpers";
import TutorialDeleteModal from "./TutorialDeleteModal";
import TutorialDuplicateModal from "./TutorialDuplicateModal";

// A menu component for tutorial cards
const TutorialCardMenu: React.FC<{
  role: string;
  tutorial: TutorialSummary;
  menu: null | HTMLElement;
  open: boolean;
  closeMenu: () => void;
}> = ({ role, tutorial, menu, open, closeMenu }) => {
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
      {role === "educator" ? (
        <Box>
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
        </Box>
      ) :
      // TO DO: handle review
      <Box>
        <MenuItem>Review</MenuItem>
      </Box>
    }
    </Menu>
  );
};

export default TutorialCardMenu;