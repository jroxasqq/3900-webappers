import React, { useEffect, useState } from "react";
import {
  Avatar,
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
import TutorialCardMenu from "./TutorialCardMenu";
import dayjs from "dayjs";
import ProgressStatusIcon from "./ProgressStatusIcon";

// A component that displays information for a tutorial
const TutorialCard: React.FC<{
  tutorial: TutorialSummary;
  totalStudents: number;
}> = ({ tutorial, totalStudents }) => {
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [role, setRole] = useState("");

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

  const capitalise = (str: string) => {
    return String(str).charAt(0).toUpperCase() + String(str).slice(1);
  }

  console.log(tutorial);

  // format progress status
  const formatProgress= (progressString: string) => {
    // turns underscore to space
    const str = progressString.split('_').join(' ');
    // capitalise first letter
    return capitalise(str);
  }

  // format tutorial status
  const formatStatus= () => {
    let statusString = capitalise(tutorial.status) + ", ";
    const release = dayjs(tutorial.release_date);
    const deadline = dayjs(tutorial.deadline);

    if (tutorial.status === "open") {
      if (deadline.isSame(dayjs(0))) {
        statusString += "no deadline";
      } else {
        statusString += `due ${formatDate(deadline)} ${formatTime(deadline)}`;
      }
    } else if (tutorial.status === "closed") {
      if (deadline.isSame(dayjs(0))) {
        statusString += "no release date or deadline";
      } else if (release.isAfter(dayjs())) {
        statusString += `releasing ${formatDate(release)} ${formatTime(release)}`;
      } else {
        statusString += `due ${formatDate(deadline)} ${formatTime(deadline)}`;
      }
    }
    return statusString;
  }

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
            if (tutorial.status === "closed" || tutorial.progress_state === "complete") {
              // TO DO: add push to review route
            }
            router.push(`${pathname}/tutorial/${tutorial.tutorial_id}`);
          }
        }}
        sx={{ marginLeft: 1, marginBottom: 1, width: "23vw", position: 'relative' }}
        className="card"
      >
        { role === "student" &&
          <ProgressStatusIcon progressStatus={tutorial.progress_state} />
        }
        <CardHeader
          action={ role === 'educator' &&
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
              {role === 'educator'
                // TO DO: ass number completed
                ? `/${totalStudents} completed`
                : formatProgress(tutorial.progress_state)
              }
            </Typography>
            <Typography variant="subtitle2" component="div">
              {formatStatus()}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      <TutorialCardMenu
        role={role}
        tutorial={tutorial}
        menu={menu}
        open={open}
        closeMenu={closeMenu}
      />
    </Box>
  );
};

export default TutorialCard;
