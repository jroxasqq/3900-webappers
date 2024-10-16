import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { TutorialSummary } from "@/types";
import { fetchRole } from "@/src/fetchHelpers";

// A component that displays information for a tutorial
const TutorialCard: React.FC<{
  tutorial: TutorialSummary;
  totalStudents: number;
}> = ({ tutorial, totalStudents }) => {
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const [role, setRole] = useState("");
  useEffect(() => {
    fetchRole(setRole);
  }, []);

  const open = Boolean(menu);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setMenu(null);
  };

  const deleteTutorial = () => {
    // TODO: make api call
  };

  return (
    <Box>
      <Card sx={{ marginLeft: 1, marginBottom: 1, width: "23vw" }}>
        <CardHeader
          action={
            <IconButton aria-label="settings" onClick={openMenu}>
              <MoreVertIcon style={{ color: "white" }} />
            </IconButton>
          }
          sx={{
            backgroundColor: `${tutorial.colour}`,
            height: 120,
          }}
        />
        <CardActionArea>
          <Box sx={{ width: "40vw", height: "130" }}></Box>
          <CardContent>
            <Typography variant="subtitle1" component="div">
              {tutorial.title}
            </Typography>
            <Typography variant="subtitle2" component="div">
              {tutorial.status}
            </Typography>
            <Typography variant="subtitle2" component="div">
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
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        {role === "student" ? (
          <>
            <MenuItem onClick={deleteTutorial}>Review</MenuItem>
          </>
        ) : (
          <>
            <MenuItem onClick={deleteTutorial}>Delete</MenuItem>
          </>
        )}
      </Menu>
    </Box>
  );
};

export default TutorialCard;
