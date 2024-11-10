import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { ClassroomSummary } from "@/types";

import ClassroomCardMenu from "./ClassroomCardMenu";
import ClassroomArchivedCardMenu from "./ClassroomArchivedCardMenu";
import { useRouter } from "next/navigation";
import { fetchRole } from "@/src/helpers/apiHelpers";
import { useAppContext } from "@/src/context";

/**
 * A component that displays information for a classroom
 */
const ClassroomCard: React.FC<{
  classroom: ClassroomSummary;
}> = ({ classroom }) => {
  const router = useRouter();

  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const open = Boolean(menu);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setMenu(null);
  };

  const { role, setRole } = useAppContext();

  useEffect(() => {
    if (!role) fetchRole(setRole);
  });

  return (
    <Box>
      <Card
        onClick={() =>
          router.push(`${role}/classroom/${classroom.classroom_id}`)
        }
        sx={{ marginLeft: 1, marginBottom: 1, width: "23vw", minWidth: 300, maxWidth: 400 }}
        className="card"
      >
        <CardHeader
          action={
            <IconButton onClick={openMenu}>
              <MoreVertIcon style={{ color: "white" }} />
            </IconButton>
          }
          sx={{
            backgroundColor: `${classroom.colour}`,
            height: 120,
          }}
        />
        <CardActionArea>
          <Box sx={{ width: "40vw", height: "130" }}></Box>
          <CardContent>
            <Typography variant="subtitle1" component="div">
              {classroom.code}
            </Typography>
            <Typography variant="subtitle2" component="div">
              {classroom.name}
            </Typography>
            <Typography variant="subtitle2" component="div">
              {classroom.term}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      {classroom.archived ? (
        <ClassroomArchivedCardMenu
          classroom={classroom}
          menu={menu}
          open={open}
          closeMenu={closeMenu}
        />
      ) : (
        <ClassroomCardMenu
          classroom={classroom}
          menu={menu}
          open={open}
          closeMenu={closeMenu}
        />
      )}
    </Box>
  );
};

export default ClassroomCard;
