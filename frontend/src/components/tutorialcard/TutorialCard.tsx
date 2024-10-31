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
import { formatDate, formatTime } from "@/src/dateHelpers";
import { usePathname, useRouter } from "next/navigation";
import TutorialDeleteModal from "./TutorialDeleteModal";

// A component that displays information for a tutorial
const TutorialCard: React.FC<{
  tutorial: TutorialSummary;
  totalStudents: number;
}> = ({ tutorial, totalStudents }) => {
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [role, setRole] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        await fetchRole(setRole);
      } catch (error) {
        console.error("Error fetching role:", error);
      }
    };

    fetchUserRole();
  }, []);

  const open = Boolean(menu);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setMenu(null);
  };

  // Routing
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Box>
      <Card
        onClick={() => {
          if (role === "educator") {
            router.push(`${pathname}/tutorial/${tutorial.tutorial_id}/create`);
          } else {
            router.push(`${pathname}/tutorial/${tutorial.tutorial_id}`);
          }
        }}
        sx={{ marginLeft: 1, marginBottom: 1, width: "23vw" }}
      >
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
            {role === "student" &&
              <Typography variant="subtitle2" component="div">
                Due: {formatDate(tutorial.deadline)},{" "}
                {formatTime(tutorial.deadline)}
              </Typography>
            }
            {role === "educator" &&
              <Typography variant="subtitle2" component="div">
                # submitted (not implemented yet)
                {/* {tutorial.submissions.length}/{totalStudents} submitted */}
              </Typography>
            }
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
        {role === "student"
          ? <MenuItem onClick={() => console.log('clicked review button')}>Review</MenuItem>
          : <MenuItem onClick={() => setDeleteOpen(true)}>Delete</MenuItem>
        }
        <TutorialDeleteModal
          tutorial={tutorial}
          open={deleteOpen}
          closeModal={() => setDeleteOpen(false)}
        />
      </Menu>
    </Box>
  );
};

export default TutorialCard;
